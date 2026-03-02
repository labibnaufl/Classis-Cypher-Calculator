// src/utils/affine.js

/**
 * Affine Cipher
 * C = (a*P + b) mod 26
 * P = a_inv * (C - b) mod 26
 */

function gcd(a, b) {
  if (b === 0) return a;
  return gcd(b, a % b);
}

// Find modular multiplicative inverse
function modInverse(a, m) {
  // Try all possible values mod m
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) {
      return x;
    }
  }
  return -1; // No inverse exists
}

function processText(text, a, b, isEncrypt) {
  if (!text) return text;
  a = parseInt(a);
  b = parseInt(b);

  if (isNaN(a) || isNaN(b)) {
    throw new Error("Keys a and b must be integers.");
  }

  a = ((a % 26) + 26) % 26; // handle negative inputs
  b = ((b % 26) + 26) % 26;

  if (gcd(a, 26) !== 1) {
    throw new Error(
      `Key 'a' (${a}) must be coprime with 26. Valid examples: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25.`,
    );
  }

  const aInv = modInverse(a, 26);
  if (!isEncrypt && aInv === -1) {
    throw new Error("Inverse of a does not exist mod 26.");
  }

  let result = "";
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const code = char.charCodeAt(0);

    // Uppercase
    if (code >= 65 && code <= 90) {
      const p = code - 65;
      const c = isEncrypt ? (a * p + b) % 26 : (aInv * (p - b)) % 26;
      const out = c < 0 ? c + 26 : c;
      result += String.fromCharCode(65 + out);
    }
    // Lowercase
    else if (code >= 97 && code <= 122) {
      const p = code - 97;
      const c = isEncrypt ? (a * p + b) % 26 : (aInv * (p - b)) % 26;
      const out = c < 0 ? c + 26 : c;
      result += String.fromCharCode(97 + out);
    }
    // Pass non-alpha
    else {
      result += char;
    }
  }
  return result;
}

export function affineEncrypt(text, a, b) {
  return processText(text, a, b, true);
}

export function affineDecrypt(text, a, b) {
  return processText(text, a, b, false);
}
