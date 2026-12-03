import { createHash } from "node:crypto";

/** A renewed API key, tied to the configured key it was renewed from. */
export interface RenewedKey {
  configuredHash: string;
  key: string;
}

/** Short hash of a key, so neither caches nor storage hold the configured key itself. */
export function hashKey(key: string): string {
  return createHash("sha256").update(key).digest("hex").slice(0, 12);
}

/** The key to send: the renewed one while it stems from the configured key, otherwise the configured key. */
export function pickKey(configured: string, stored: string | undefined): string {
  if (!stored) {
    return configured;
  }
  try {
    const renewed = JSON.parse(stored) as RenewedKey;
    return renewed.configuredHash === hashKey(configured) && renewed.key ? renewed.key : configured;
  } catch {
    return configured;
  }
}

/** Serializes a renewed key for storage. */
export function renewedKeyValue(configured: string, key: string): string {
  return JSON.stringify({ configuredHash: hashKey(configured), key } satisfies RenewedKey);
}

/** easyVerein keys expire after 30 days; from the halfway point responses carry this header. */
export function needsRenewal(headers: Headers): boolean {
  return headers.get("token_refresh_needed")?.toLowerCase() === "true";
}
