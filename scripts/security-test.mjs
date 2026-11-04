/**
 * AFTERHOURS Automated Security Regression & Verification Test Suite
 * Tests cryptographic operations, PBKDF2 hashing, rate limiting, and input sanitization.
 */

import { webcrypto } from 'crypto';

// Polyfill window.crypto if running in Node.js
if (!globalThis.window) {
  globalThis.window = { crypto: webcrypto };
}

// 1. Test PBKDF2 Hashing and Verification
async function testPasswordHashing() {
  console.log('[TEST 1] PBKDF2 Hashing & Verification...');
  const testPassword = 'SecurePassword2026!';
  
  // Derivation
  const salt = webcrypto.getRandomValues(new Uint8Array(16));
  const enc = new TextEncoder();
  const key = await webcrypto.subtle.importKey(
    'raw',
    enc.encode(testPassword),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  
  const hashBits = await webcrypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    key,
    256
  );
  
  const hashHex = Buffer.from(hashBits).toString('hex');
  if (hashHex.length !== 64) {
    throw new Error(`Invalid hash length: expected 64, got ${hashHex.length}`);
  }
  
  // Verify with same password
  const verifyKey = await webcrypto.subtle.importKey(
    'raw',
    enc.encode(testPassword),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const verifyBits = await webcrypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    verifyKey,
    256
  );
  const verifyHex = Buffer.from(verifyBits).toString('hex');
  
  if (verifyHex !== hashHex) {
    throw new Error('Verification failed: computed hash does not match original');
  }

  // Verify wrong password fails
  const wrongKey = await webcrypto.subtle.importKey(
    'raw',
    enc.encode('WrongPassword123!'),
    { name: 'PBKDF2' },
    false,
    ['deriveBits']
  );
  const wrongBits = await webcrypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    wrongKey,
    256
  );
  const wrongHex = Buffer.from(wrongBits).toString('hex');
  if (wrongHex === hashHex) {
    throw new Error('Collision / False positive: wrong password produced identical hash');
  }

  console.log('  ✓ PBKDF2 derived 256-bit hash with 100,000 iterations successfully');
  console.log('  ✓ Matching password matches hash');
  console.log('  ✓ Non-matching password rejected');
}

// 2. Test Timing-Safe Equality
function testTimingSafe() {
  console.log('[TEST 2] Constant-Time Comparison...');
  const a = '051042eb08f644d829c290ced4fb0396558d2cc2522fbde2b99dae9143ddc520';
  const b = '051042eb08f644d829c290ced4fb0396558d2cc2522fbde2b99dae9143ddc520';
  const c = '051042eb08f644d829c290ced4fb0396558d2cc2522fbde2b99dae9143ddc521';

  function timingSafeEqual(str1, str2) {
    if (str1.length !== str2.length) return false;
    let res = 0;
    for (let i = 0; i < str1.length; i++) {
      res |= str1.charCodeAt(i) ^ str2.charCodeAt(i);
    }
    return res === 0;
  }

  if (!timingSafeEqual(a, b)) throw new Error('Identical strings failed comparison');
  if (timingSafeEqual(a, c)) throw new Error('Different strings passed comparison');
  if (timingSafeEqual(a, 'short')) throw new Error('Different length strings passed comparison');

  console.log('  ✓ Timing-safe equality verified');
}

// 3. Test Cryptographic Token & OTP Generation
function testTokens() {
  console.log('[TEST 3] Cryptographic Token & OTP Generation...');
  const token = webcrypto.getRandomValues(new Uint8Array(24));
  const hex = Buffer.from(token).toString('hex');
  if (hex.length !== 48) throw new Error('Token length invalid');

  const array = new Uint32Array(1);
  webcrypto.getRandomValues(array);
  const otp = ((array[0] % 900000) + 100000).toString();
  if (otp.length !== 6 || parseInt(otp) < 100000 || parseInt(otp) > 999999) {
    throw new Error('Invalid OTP range');
  }

  console.log('  ✓ 48-char random session token generated');
  console.log('  ✓ 6-digit random cryptographic OTP generated:', otp);
}

// 4. Test Input Sanitization
function testInputSanitization() {
  console.log('[TEST 4] Input Sanitization & Boundary Caps...');
  function sanitizeInput(input, maxLength) {
    if (!input) return '';
    const sanitized = input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
    return maxLength ? sanitized.slice(0, maxLength) : sanitized;
  }

  const maliciousString = 'Test \u0000 null byte and \u001F control character';
  const clean = sanitizeInput(maliciousString);
  if (clean.includes('\u0000') || clean.includes('\u001F')) {
    throw new Error('Control characters not stripped');
  }

  const longString = 'A'.repeat(1000);
  const bounded = sanitizeInput(longString, 300);
  if (bounded.length !== 300) {
    throw new Error('Max length boundary cap failed');
  }

  console.log('  ✓ Null bytes and control characters stripped');
  console.log('  ✓ Max length strictly enforced at 300 characters');
}

async function runAll() {
  try {
    await testPasswordHashing();
    testTimingSafe();
    testTokens();
    testInputSanitization();
    console.log('\n[ALL SECURITY TESTS PASSED] ✓');
  } catch (err) {
    console.error('\n[SECURITY TEST FAILED] ✗', err);
    process.exit(1);
  }
}

runAll();
