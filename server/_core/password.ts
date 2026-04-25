import crypto from "node:crypto";

const SCRYPT_KEYLEN = 64;

export function hashPassword(password: string) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string) {
  const [salt, originalHash] = storedHash.split(":");
  if (!salt || !originalHash) return false;

  const derived = crypto.scryptSync(password, salt, SCRYPT_KEYLEN).toString("hex");
  const originalBuffer = Buffer.from(originalHash, "hex");
  const derivedBuffer = Buffer.from(derived, "hex");

  if (originalBuffer.length !== derivedBuffer.length) return false;

  return crypto.timingSafeEqual(originalBuffer, derivedBuffer);
}
