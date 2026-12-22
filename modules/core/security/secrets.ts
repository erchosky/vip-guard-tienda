import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";

export function safeEqual(received: unknown, expected: string) {
  if (typeof received !== "string") return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(received), digest(expected));
}

