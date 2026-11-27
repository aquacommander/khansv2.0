import nextVitals from "eslint-config-next/core-web-vitals";

const config = [
  ...nextVitals,
  {
    // Mount-time reads of browser-only state (sessionStorage, clock, scroll)
    // legitimately set state in an effect; keep this visible but non-blocking.
    rules: { "react-hooks/set-state-in-effect": "warn" },
  },
  { ignores: [".next/**", "node_modules/**", "next-env.d.ts"] },
];

export default config;
