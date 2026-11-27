// Per-request Content-Security-Policy nonce.
//
// src/server.ts creates a random nonce for every request and runs the
// request inside an AsyncLocalStorage scope. That store is published on
// globalThis so this module stays free of Node imports and is safe to
// bundle for the browser (where it simply returns undefined).

const STORE_KEY = "__portfolioCspNonceStore";

type NonceStore = { getStore(): string | undefined };

export function getCspNonce(): string | undefined {
  if (typeof window !== "undefined") return undefined;
  const store = (globalThis as Record<string, unknown>)[STORE_KEY] as NonceStore | undefined;
  return store?.getStore();
}

export function publishNonceStore(store: NonceStore) {
  (globalThis as Record<string, unknown>)[STORE_KEY] = store;
}

export function buildCsp(nonce: string): string {
  return [
    "default-src 'self'",
    // Only our own bundles and nonce-stamped hydration scripts may run.
    `script-src 'self' 'nonce-${nonce}'`,
    // Inline style attributes come from framer-motion animations.
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    "media-src 'self'",
    // The Spotify embed (driven via postMessage) is the only allowed frame.
    "frame-src https://open.spotify.com",
    "connect-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ].join("; ");
}
