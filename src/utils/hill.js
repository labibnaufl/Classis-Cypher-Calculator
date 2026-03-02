// src/utils/hill.js

function modMatInv(a, m) {
  let aInv = -1;
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) {
      aInv = x;
      break;
    }
  }
  return aInv;
}

function mod(n, m) {
  return ((n % m) + m) % m;
}

function determinant(matrix) {
  if (matrix.length === 2) {
    return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
  }
  if (matrix.length === 3) {
    return (
      matrix[0][0] *
        (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1]) -
      matrix[0][1] *
        (matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]) +
      matrix[0][2] * (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0])
    );
  }
  throw new Error("Unsupported matrix size");
}

function adjoint(matrix) {
  if (matrix.length === 2) {
    return [
      [matrix[1][1], -matrix[0][1]],
      [-matrix[1][0], matrix[0][0]],
    ];
  }
  if (matrix.length === 3) {
    return [
      [
        matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1],
        -(matrix[0][1] * matrix[2][2] - matrix[0][2] * matrix[2][1]),
        matrix[0][1] * matrix[1][2] - matrix[0][2] * matrix[1][1],
      ],
      [
        -(matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0]),
        matrix[0][0] * matrix[2][2] - matrix[0][2] * matrix[2][0],
        -(matrix[0][0] * matrix[1][2] - matrix[0][2] * matrix[1][0]),
      ],
      [
        matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0],
        -(matrix[0][0] * matrix[2][1] - matrix[0][1] * matrix[2][0]),
        matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0],
      ],
    ];
  }
}

function invertMatrixModulo(matrix, modulus) {
  let det = determinant(matrix);
  let detInv = modMatInv(mod(det, modulus), modulus);

  if (detInv === -1) {
    throw new Error("Matrix is not invertible modulo " + modulus);
  }

  let adj = adjoint(matrix);
  let result = [];

  for (let i = 0; i < matrix.length; i++) {
    result.push([]);
    for (let j = 0; j < matrix.length; j++) {
      result[i].push(mod(adj[i][j] * detInv, modulus));
    }
  }

  return result;
}

export function validateMatrix(matrixGrid) {
  try {
    let det = determinant(matrixGrid);
    let detMod = mod(det, 26);
    let aInv = modMatInv(detMod, 26);
    return aInv !== -1;
  } catch {
    return false;
  }
}

function processHill(text, matrixGrid, isEncrypt) {
  const n = matrixGrid.length;
  let cleaned = (text || "").toUpperCase().replace(/[^A-Z]/g, "");

  // pad with 'X'
  while (cleaned.length % n !== 0) {
    cleaned += "X";
  }

  let targetMatrix = matrixGrid;
  if (!isEncrypt) {
    targetMatrix = invertMatrixModulo(matrixGrid, 26);
  }

  let result = "";
  for (let i = 0; i < cleaned.length; i += n) {
    let vector = [];
    for (let j = 0; j < n; j++) {
      vector.push(cleaned.charCodeAt(i + j) - 65);
    }

    let outVector = Array(n).fill(0);
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        outVector[r] += targetMatrix[r][c] * vector[c];
      }
      outVector[r] = mod(outVector[r], 26);
      result += String.fromCharCode(outVector[r] + 65);
    }
  }

  return result;
}

export function hillEncrypt(text, matrixGrid) {
  if (!text || !matrixGrid || matrixGrid.length === 0) return "";
  return processHill(text, matrixGrid, true);
}

export function hillDecrypt(text, matrixGrid) {
  if (!text || !matrixGrid || matrixGrid.length === 0) return "";
  return processHill(text, matrixGrid, false);
}
