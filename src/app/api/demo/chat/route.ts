import Anthropic from "@anthropic-ai/sdk";
import { DOCUMENT_SYSTEM, KNOWLEDGE_SYSTEM, knowledgeBlocks } from "@/lib/ai/knowledge";
import { checkDemoLimit } from "@/lib/ai/rate-limit";

/**
 * POST /api/demo/chat — powers the live Demo Lab chats.
 *
 * Body: { mode: "knowledge" | "document", messages: [{ role, content }], document?: string }
 * Response: newline-delimited JSON events, one per line:
 *   { t: "text", v }               — a chunk of answer text
 *   { t: "cite", title, quote }    — a source the current answer cites
 *   { t: "refused" }               — declined; discard the partial answer
 *   { t: "error", message }        — something went wrong
 *   { t: "done" }
 */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Long answers stream for a while; give the function room (Vercel caps by plan).
export const maxDuration = 60;

const MODEL = "claude-opus-5-5";
const MAX_TURNS = 12;
const MAX_MESSAGE_CHARS = 2_000;
const MAX_DOCUMENT_CHARS = 40_000;

type Mode = "knowledge" | "document";
interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

function parseBody(body: unknown):
  | { ok: true; mode: Mode; turns: ChatTurn[]; document?: string }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid request." };
  const { mode, messages, document } = body as Record<string, unknown>;

  if (mode !== "knowledge" && mode !== "document") return { ok: false, error: "Unknown demo." };
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_TURNS) {
    return { ok: false, error: "This conversation is too long. Start a new one to keep going." };
  }

  const turns: ChatTurn[] = [];
  for (const [i, m] of messages.entries()) {
    const role = (m as ChatTurn)?.role;
    const content = (m as ChatTurn)?.content;
    const expected = i % 2 === 0 ? "user" : "assistant";
    if (role !== expected || typeof content !== "string" || !content.trim()) {
      return { ok: false, error: "Invalid message history." };
    }
    if (content.length > MAX_MESSAGE_CHARS * (role === "assistant" ? 4 : 1)) {
      return { ok: false, error: `Messages are limited to ${MAX_MESSAGE_CHARS} characters.` };
    }
    turns.push({ role, content });
  }
  if (turns[turns.length - 1].role !== "user") return { ok: false, error: "Invalid message history." };

  if (mode === "document") {
    if (typeof document !== "string" || !document.trim()) {
      return { ok: false, error: "Paste a document first." };
    }
    if (document.length > MAX_DOCUMENT_CHARS) {
      return { ok: false, error: `Documents are limited to ${MAX_DOCUMENT_CHARS.toLocaleString()} characters in the demo.` };
    }
    return { ok: true, mode, turns, document };
  }
  return { ok: true, mode, turns };
}

function json(status: number, message: string, headers: Record<string, string> = {}) {
  return Response.json({ error: message }, { status, headers });
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return json(503, "The live demo isn't configured yet. Please check back soon.");
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json(400, "Invalid request.");
  }
  const parsed = parseBody(body);
  if (!parsed.ok) return json(400, parsed.error);

  // x-forwarded-for is trustworthy only behind a proxy that sets it (Vercel,
  // Cloudflare, nginx). Exposed directly, clients can spoof it.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
  const limit = await checkDemoLimit(ip);
  if (!limit.ok) return json(429, limit.reason, { "Retry-After": String(limit.retryAfterSec) });

  // Documents ride in the first user turn; later turns are plain text.
  const docBlocks: Anthropic.Beta.BetaContentBlockParam[] =
    parsed.mode === "knowledge"
      ? knowledgeBlocks()
      : [
          {
            type: "document",
            source: { type: "text", media_type: "text/plain", data: parsed.document! },
            title: "Pasted document",
            citations: { enabled: true },
          },
        ];
  const messages: Anthropic.Beta.BetaMessageParam[] = parsed.turns.map((t, i) =>
    i === 0 ? { role: "user", content: [...docBlocks, { type: "text", text: t.content }] } : t,
  );

  const client = new Anthropic();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: Record<string, unknown>) =>
        controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));

      try {
        const response = client.beta.messages.stream(
          {
            model: MODEL,
            // Public demo: answers are meant to be short, so cap output to bound cost.
            max_tokens: 4096,
            output_config: { effort: "low" }, // quick conversational answers
            system: parsed.mode === "knowledge" ? KNOWLEDGE_SYSTEM : DOCUMENT_SYSTEM,
            messages,
            // If a safety classifier declines, retry on a fallback model in the same call.
            betas: ["server-side-fallback-2026-07-01"],
            fallbacks: "default",
          },
          { signal: req.signal },
        );

        for await (const event of response) {
          if (event.type !== "content_block_delta") continue;
          if (event.delta.type === "text_delta") {
            send({ t: "text", v: event.delta.text });
          } else if (event.delta.type === "citations_delta") {
            const c = event.delta.citation;
            if (c.type === "char_location") {
              send({ t: "cite", title: c.document_title ?? "Source", quote: c.cited_text });
            }
          }
        }

        const final = await response.finalMessage();
        if (final.stop_reason === "refusal") send({ t: "refused" });
        send({ t: "done" });
      } catch (err) {
        if (req.signal.aborted) {
          // Visitor closed the tab or hit stop; nothing to report.
        } else if (err instanceof Anthropic.RateLimitError) {
          send({ t: "error", message: "The demo is busy right now. Please try again in a minute." });
        } else if (err instanceof Anthropic.AuthenticationError) {
          console.error("[demo/chat] Anthropic authentication failed — check ANTHROPIC_API_KEY");
          send({ t: "error", message: "The live demo isn't configured correctly. Please check back soon." });
        } else if (err instanceof Anthropic.APIError) {
          console.error(`[demo/chat] Anthropic API error ${err.status}:`, err.message);
          send({ t: "error", message: "Something went wrong on our side. Please try again." });
        } else {
          console.error("[demo/chat] unexpected error:", err);
          send({ t: "error", message: "Something went wrong on our side. Please try again." });
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
