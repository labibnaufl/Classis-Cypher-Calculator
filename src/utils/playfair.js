// src/utils/playfair.js

export function generatePlayfairMatrix(key) {
  const alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ"; // No 'J'
  let keyStr = (key || "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .replace(/J/g, "I");

  let matrix = [];
  let used = new Set();

  for (let char of keyStr) {
    if (!used.has(char)) {
      matrix.push(char);
      used.add(char);
    }
  }

  for (let char of alphabet) {
    if (!used.has(char)) {
      matrix.push(char);
      used.add(char);
    }
  }

  // Convert flat array to 5x5 2D array
  let grid = [];
  for (let i = 0; i < 25; i += 5) {
    grid.push(matrix.slice(i, i + 5));
  }

  return grid;
}

function findPosition(grid, char) {
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (grid[r][c] === char) {
        return { r, c };
      }
    }
  }
  return null;
}

function prepareText(text) {
  let cleaned = (text || "")
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .replace(/J/g, "I");
  let pairs = [];

  let i = 0;
  while (i < cleaned.length) {
    let char1 = cleaned[i];
    let char2 = cleaned[i + 1] || "X";

    if (char1 === char2) {
      pairs.push([char1, "X"]);
      i++;
    } else {
      pairs.push([char1, char2]);
      i += 2;
    }
  }
  return pairs;
}

function processPlayfair(text, grid, isEncrypt) {
  const pairs = prepareText(text);
  let result = "";
  let shift = isEncrypt ? 1 : 4; // 4 is equivalent to -1 mod 5

  for (let [char1, char2] of pairs) {
    let pos1 = findPosition(grid, char1);
    let pos2 = findPosition(grid, char2);

    if (pos1.r === pos2.r) {
      // Same row
      result += grid[pos1.r][(pos1.c + shift) % 5];
      result += grid[pos2.r][(pos2.c + shift) % 5];
    } else if (pos1.c === pos2.c) {
      // Same column
      result += grid[(pos1.r + shift) % 5][pos1.c];
      result += grid[(pos2.r + shift) % 5][pos2.c];
    } else {
      // Rectangle
      result += grid[pos1.r][pos2.c];
      result += grid[pos2.r][pos1.c];
    }
  }

  return result;
}

export function playfairEncrypt(text, key) {
  if (!text) return "";
  const grid = generatePlayfairMatrix(key);
  return processPlayfair(text, grid, true);
}

export function playfairDecrypt(text, key) {
  if (!text) return "";
  const grid = generatePlayfairMatrix(key);
  // Note: Playfair decrypt usually just applies the reverse shift,
  // but it doesn't automatically drop the filler 'X's added during prep.
  // We'll return exactly what comes out of the reverse matrix.
  return processPlayfair(text, grid, false);
}
