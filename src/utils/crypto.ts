/**
 * AFTERHOURS Cryptographic Security Utilities
 * Implements PBKDF2-HMAC-SHA256 password hashing, cryptographically random salt/token generation,
 * and timing-safe comparisons using the standard Web Crypto API (NIST SP 800-132 compliant).
 */

const PBKDF2_ITERATIONS = 100_000;
const HASH_KEY_LENGTH = 256; // bits

/**
 * Converts an ArrayBuffer to a hex string
 */
function bufferToHex(buffer: ArrayBuffer): string {
  const byteArray = new Uint8Array(buffer);
  return Array.from(byteArray)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Converts a hex string to a Uint8Array
 */
function hexToBuffer(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.substring(i, i + 2), 16);
  }
  return bytes;
}

/**
 * Generates a cryptographically strong random salt (16 bytes)
 */
export function generateSalt(byteLength: number = 16): string {
  const salt = new Uint8Array(byteLength);
  window.crypto.getRandomValues(salt);
  return bufferToHex(salt.buffer);
}

/**
 * Generates an opaque, cryptographically random session/reset token
 */
export function generateSecureToken(byteLength: number = 24): string {
  const token = new Uint8Array(byteLength);
  window.crypto.getRandomValues(token);
  return bufferToHex(token.buffer);
}

/**
 * Generates a cryptographically random 6-digit recovery code
 */
export function generateOtpCode(): string {
  const array = new Uint32Array(1);
  window.crypto.getRandomValues(array);
  const code = (array[0] % 900000) + 100000;
  return code.toString();
}

/**
 * Derives a PBKDF2-HMAC-SHA256 hash for a plaintext password
 */
export async function hashPassword(
  password: string,
  providedSalt?: string
): Promise<{ hash: string; salt: string }> {
  const saltHex = providedSalt || generateSalt();
  const saltBuffer = hexToBuffer(saltHex);

  const enc = new TextEncoder();
  const passwordKey = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );

  const derivedBits = await window.crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBuffer.buffer as ArrayBuffer,
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    passwordKey,
    HASH_KEY_LENGTH
  );

  return {
    hash: bufferToHex(derivedBits),
    salt: saltHex,
  };
}

/**
 * Constant-time string comparison to prevent timing attacks
 */
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

/**
 * Verifies a plaintext password against a stored PBKDF2 hash and salt
 */
export async function verifyPassword(
  password: string,
  storedHash: string,
  salt: string
): Promise<boolean> {
  try {
    const { hash } = await hashPassword(password, salt);
    return timingSafeEqual(hash, storedHash);
  } catch (err) {
    console.error('Password verification error:', err);
    return false;
  }
}

/**
 * Sanitizes and strips potentially dangerous control characters from user text
 */
export function sanitizeInput(input: string, maxLength?: number): string {
  if (!input) return '';
  // Remove null bytes and non-printable control characters except standard whitespace
  const sanitized = input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
  return maxLength ? sanitized.slice(0, maxLength) : sanitized;
}

/**
 * List of notoriously weak and common passwords
 */
const COMMON_WEAK_PASSWORDS = new Set([
  'password',
  'password123',
  '12345678',
  '123456789',
  '1234567890',
  'qwerty123',
  'qwertyuiop',
  'afterhours',
  'admin123',
  'welcome123',
  'letmein123',
]);

/**
 * Validates password complexity according to security baseline
 */
export function validatePasswordStrength(password: string): { isValid: boolean; message?: string } {
  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }
  if (password.length < 8) {
    return { isValid: false, message: 'Password must be at least 8 characters long' };
  }
  if (password.length > 128) {
    return { isValid: false, message: 'Password cannot exceed 128 characters' };
  }
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Include both uppercase and lowercase letters' };
  }
  if (!/[0-9]/.test(password)) {
    return { isValid: false, message: 'Include at least one number' };
  }
  if (COMMON_WEAK_PASSWORDS.has(password.toLowerCase())) {
    return { isValid: false, message: 'This password is too common and easily guessed' };
  }
  return { isValid: true };
}
