"use client";

import { useEffect, useRef, useState } from "react";
import type { LiveDemo as LiveDemoConfig } from "@/content/demos";
import { cn } from "@/lib/utils";

interface Source {
  title: string;
  quote: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  status?: "streaming" | "ok" | "error" | "refused";
}

const MAX_DOC = 40_000;
const MAX_MSG = 2_000;
const MAX_TURNS = 12;

/** Turns that can be sent back as history: only exchanges that completed. */
function history(messages: Message[]) {
  const out: { role: "user" | "assistant"; content: string }[] = [];
  for (let i = 0; i + 1 < messages.length; i += 2) {
    const [u, a] = [messages[i], messages[i + 1]];
    if (a.status === "ok" && a.content) {
      out.push({ role: "user", content: u.content }, { role: "assistant", content: a.content });
    }
  }
  return out;
}

export function LiveDemo({ config }: { config: LiveDemoConfig }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [doc, setDoc] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const isDoc = config.mode === "document";
  const turnsLeft = MAX_TURNS - history(messages).length;

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  function patchLast(fn: (m: Message) => Message) {
    setMessages((prev) => [...prev.slice(0, -1), fn(prev[prev.length - 1])]);
  }

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    if (isDoc && !doc.trim()) {
      setNotice("Paste a document (or load the sample) first.");
      return;
    }
    if (turnsLeft < 1) {
      setNotice("This conversation is at its limit. Start a new one to keep going.");
      return;
    }
    setNotice(null);
    setInput("");

    const payload = {
      mode: config.mode,
      messages: [...history(messages), { role: "user", content: question }],
      ...(isDoc ? { document: doc } : {}),
    };
    setMessages((prev) => [
      ...prev,
      { role: "user", content: question },
      { role: "assistant", content: "", sources: [], status: "streaming" },
    ]);
    setBusy(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/demo/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let finished = false;

      while (!finished) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.trim()) continue;
          const ev = JSON.parse(line);
          if (ev.t === "text") {
            patchLast((m) => ({ ...m, content: m.content + ev.v }));
          } else if (ev.t === "cite") {
            patchLast((m) =>
              m.sources?.some((s) => s.title === ev.title && s.quote === ev.quote)
                ? m
                : { ...m, sources: [...(m.sources ?? []), { title: ev.title, quote: ev.quote }] },
            );
          } else if (ev.t === "refused") {
            patchLast((m) => ({
              ...m,
              content: "Sorry, I can't help with that one. Try asking something else.",
              sources: [],
              status: "refused",
            }));
            finished = true;
          } else if (ev.t === "error") {
            throw new Error(ev.message);
          } else if (ev.t === "done") {
            patchLast((m) => (m.status === "streaming" ? { ...m, status: "ok" } : m));
            finished = true;
          }
        }
      }
      // Stream ended without "done" (connection dropped).
      patchLast((m) =>
        m.status === "streaming"
          ? { ...m, status: m.content ? "ok" : "error", content: m.content || "The connection dropped. Please try again." }
          : m,
      );
    } catch (err) {
      const stopped = controller.signal.aborted;
      patchLast((m) => ({
        ...m,
        status: stopped && m.content ? "ok" : "error",
        content: stopped
          ? m.content || "Stopped."
          : err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.",
      }));
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([]);
    setNotice(null);
  }

  return (
    <div className="rounded-2xl border border-line bg-canvas overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3">
        <span className="label-system flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full pulse-dot" style={{ background: "var(--status)" }} />
          Live · powered by Claude
        </span>
        {messages.length > 0 && (
          <button type="button" onClick={reset} className="label-system link-underline">
            New conversation
          </button>
        )}
      </div>

      <div className={cn("grid", isDoc && "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]")}>
        {/* Document input */}
        {isDoc && (
          <div className="border-b border-line lg:border-b-0 lg:border-r p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor="demo-doc" className="label-system">
                Your document
              </label>
              {config.sampleDocument && (
                <button
                  type="button"
                  className="label-system link-underline"
                  onClick={() => {
                    setDoc(config.sampleDocument!);
                    setNotice(null);
                  }}
                  disabled={busy}
                >
                  Load sample contract
                </button>
              )}
            </div>
            <textarea
              id="demo-doc"
              value={doc}
              onChange={(e) => setDoc(e.target.value.slice(0, MAX_DOC))}
              placeholder="Paste the text of a contract, invoice, or form…"
              className="min-h-[260px] lg:min-h-[420px] flex-1 w-full resize-y rounded-xl border border-line bg-surface p-4 text-[0.85rem] leading-relaxed font-mono focus:outline-none focus:border-[color:var(--line-strong)]"
              disabled={busy}
            />
            <div className="label-system text-[0.6rem]" style={{ color: "var(--ink-muted)" }}>
              {doc.length.toLocaleString()} / {MAX_DOC.toLocaleString()} characters · don&apos;t paste anything confidential
            </div>
          </div>
        )}

        {/* Conversation */}
        <div className="flex flex-col min-h-[420px]">
          <div
            ref={logRef}
            className="flex-1 overflow-y-auto p-5 space-y-5 max-h-[520px]"
            aria-live="polite"
            aria-busy={busy}
          >
            {messages.length === 0 && (
              <div className="space-y-4">
                <p className="text-ink-muted text-[0.95rem]">Try one of these, or ask your own question:</p>
                <div className="flex flex-wrap gap-2">
                  {config.suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-line px-4 py-2 text-left text-[0.85rem] transition-colors hover:border-[color:var(--accent)] hover:bg-[color:var(--accent-soft)]"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-inverse text-inverse-text px-4 py-2.5 text-[0.92rem] whitespace-pre-wrap">
                    {m.content}
                  </div>
                </div>
              ) : (
                <div key={i} className="max-w-[92%]">
                  <div
                    className={cn(
                      "text-[0.95rem] leading-relaxed whitespace-pre-wrap",
                      (m.status === "error" || m.status === "refused") && "text-[color:var(--accent)]",
                    )}
                  >
                    {m.content}
                    {m.status === "streaming" && (
                      <span className="inline-block h-4 w-1.5 translate-y-0.5 ml-0.5 animate-pulse bg-[color:var(--ink)]" aria-hidden="true" />
                    )}
                    {m.status === "streaming" && !m.content && <span className="sr-only">Thinking…</span>}
                  </div>
                  {m.sources && m.sources.length > 0 && (
                    <div className="mt-3 border-l-2 pl-3 space-y-2" style={{ borderColor: "var(--accent-2)" }}>
                      <div className="label-system text-[0.6rem]" style={{ color: "var(--accent-2)" }}>
                        Sources
                      </div>
                      {m.sources.map((s, j) => (
                        <div key={j} className="text-[0.8rem] leading-snug">
                          <span className="font-semibold">{s.title}</span>
                          <span className="text-ink-muted"> — “{s.quote.length > 180 ? `${s.quote.slice(0, 180).trim()}…` : s.quote.trim()}”</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ),
            )}
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="border-t border-line p-4 flex flex-col gap-2"
          >
            {notice && (
              <p className="text-[0.85rem]" style={{ color: "var(--accent)" }} role="alert">
                {notice}
              </p>
            )}
            <div className="flex items-end gap-3">
              <label htmlFor={`demo-input-${config.mode}`} className="sr-only">
                Your question
              </label>
              <textarea
                id={`demo-input-${config.mode}`}
                value={input}
                onChange={(e) => setInput(e.target.value.slice(0, MAX_MSG))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send(input);
                  }
                }}
                rows={1}
                placeholder={isDoc ? "Ask about the document…" : "Ask a question…"}
                className="flex-1 resize-none rounded-xl border border-line bg-surface px-4 py-3 text-[0.95rem] focus:outline-none focus:border-[color:var(--line-strong)]"
              />
              {busy ? (
                <button type="button" onClick={() => abortRef.current?.abort()} className="btn">
                  <span>Stop</span>
                </button>
              ) : (
                <button type="submit" className="btn btn--accent" disabled={!input.trim()}>
                  <span>Send</span>
                </button>
              )}
            </div>
            <p className="label-system text-[0.58rem]" style={{ color: "var(--ink-muted)" }}>
              AI can make mistakes — check the cited sources. Demo conversations aren&apos;t stored by us.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
