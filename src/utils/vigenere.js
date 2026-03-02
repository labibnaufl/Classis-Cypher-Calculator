// src/utils/vigenere.js

/**
 * Standard Vigenere Cipher
 * A-Z mapped to 0-25. Non-alpha characters pass through unchanged.
 */

const aCode = "A".charCodeAt(0);
const zCode = "Z".charCodeAt(0);
const aCodeLower = "a".charCodeAt(0);
const zCodeLower = "z".charCodeAt(0);

function isAlpha(char) {
  const code = char.charCodeAt(0);
  return (
    (code >= aCode && code <= zCode) ||
    (code >= aCodeLower && code <= zCodeLower)
  );
}

function getCharShift(char) {
  const code = char.charCodeAt(0);
  if (code >= aCode && code <= zCode) return code - aCode;
  if (code >= aCodeLower && code <= zCodeLower) return code - aCodeLower;
  return 0;
}

export function vigenereEncrypt(text, key) {
  if (!text || !key) return text;

  const keyUpper = key.replace(/[^A-Za-z]/g, "").toUpperCase();
  if (keyUpper.length === 0) return text;

  let result = "";
  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (isAlpha(char)) {
      const isUpper = char === char.toUpperCase();
      const p = getCharShift(char);
      const k = getCharShift(keyUpper[keyIndex % keyUpper.length]);

      const c = (p + k) % 26;
      const base = isUpper ? aCode : aCodeLower;

      result += String.fromCharCode(base + c);
      keyIndex++;
    } else {
      result += char; // pass through
    }
  }

  return result;
}

export function vigenereDecrypt(text, key) {
  if (!text || !key) return text;

  const keyUpper = key.replace(/[^A-Za-z]/g, "").toUpperCase();
  if (keyUpper.length === 0) return text;

  let result = "";
  let keyIndex = 0;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (isAlpha(char)) {
      const isUpper = char === char.toUpperCase();
      const c = getCharShift(char);
      const k = getCharShift(keyUpper[keyIndex % keyUpper.length]);

      let p = (c - k) % 26;
      if (p < 0) p += 26;

      const base = isUpper ? aCode : aCodeLower;
      result += String.fromCharCode(base + p);
      keyIndex++;
    } else {
      result += char;
    }
  }

  return result;
}
