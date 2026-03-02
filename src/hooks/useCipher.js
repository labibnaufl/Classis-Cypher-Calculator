// src/hooks/useCipher.js
import { useState } from "react";
import { vigenereEncrypt, vigenereDecrypt } from "../utils/vigenere";
import { affineEncrypt, affineDecrypt } from "../utils/affine";
import {
  playfairEncrypt,
  playfairDecrypt,
  generatePlayfairMatrix,
} from "../utils/playfair";
import { hillEncrypt, hillDecrypt, validateMatrix } from "../utils/hill";
import { enigmaEncrypt } from "../utils/enigma";

export function useCipher() {
  const [activeCipher, setActiveCipher] = useState("vigenere");
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const [keys, setKeys] = useState({
    vigenere: { keyword: "KEY" },
    affine: { a: 5, b: 8 },
    playfair: { keyword: "SECRET" },
    hill: { size: 2, matrix: [3, 3, 2, 5] },
    enigma: {
      rotors: ["I", "II", "III"],
      positions: ["A", "A", "A"],
      plugboard: "",
    },
  });

  const updateKey = (cipher, param, value) => {
    setKeys((prev) => ({
      ...prev,
      [cipher]: {
        ...prev[cipher],
        [param]: value,
      },
    }));
  };

  const processEncryption = (isEncrypt) => {
    setError("");
    try {
      let out = "";
      if (activeCipher === "vigenere") {
        const key = keys.vigenere.keyword;
        out = isEncrypt
          ? vigenereEncrypt(text, key)
          : vigenereDecrypt(text, key);
      } else if (activeCipher === "affine") {
        const { a, b } = keys.affine;
        out = isEncrypt ? affineEncrypt(text, a, b) : affineDecrypt(text, a, b);
      } else if (activeCipher === "playfair") {
        const key = keys.playfair.keyword;
        out = isEncrypt
          ? playfairEncrypt(text, key)
          : playfairDecrypt(text, key);
      } else if (activeCipher === "hill") {
        const { size, matrix } = keys.hill;
        let grid = [];
        for (let i = 0; i < size; i++) {
          grid.push(matrix.slice(i * size, i * size + size).map(Number));
        }
        if (!validateMatrix(grid)) {
          throw new Error(
            "Matrix is not invertible mod 26. Try different key values.",
          );
        }
        out = isEncrypt ? hillEncrypt(text, grid) : hillDecrypt(text, grid);
      } else if (activeCipher === "enigma") {
        out = enigmaEncrypt(text, keys.enigma); // Enigma is symmetric
      }
      setResult(out);
    } catch (err) {
      setError(err.message || "An error occurred during processing.");
      setResult("");
    }
  };

  return {
    activeCipher,
    setActiveCipher,
    text,
    setText,
    result,
    error,
    keys,
    updateKey,
    processEncryption,
  };
}
