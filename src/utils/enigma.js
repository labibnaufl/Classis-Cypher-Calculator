// src/utils/enigma.js

const ROTORS = {
  I: { wiring: "EKMFLGDQVZNTOWYHXUSPAIBRCJ", notch: "Q" },
  II: { wiring: "AJDKSIRUXBLHWTMCQGZNPYFVOE", notch: "E" },
  III: { wiring: "BDFHJLCPRTXVZNYEIWGAKMUSQO", notch: "V" },
  IV: { wiring: "ESOVPZJAYQUIRHXLNFTGKDCMWB", notch: "J" },
  V: { wiring: "VZBRGITYUPSDNHLXAWMJQOFECK", notch: "Z" },
};

const REFLECTORS = {
  B: "YRUHQSLDPXNGOKMIEBFZCWVJAT",
  C: "FVPJIAOYEDRZXWGCTKUQSBNMHL",
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function charToIndex(c) {
  return c.charCodeAt(0) - 65;
}

function indexToChar(i) {
  return String.fromCharCode((((i % 26) + 26) % 26) + 65);
}

class Rotor {
  constructor(config, initialPosition, ringSetting = "A") {
    this.wiring = ROTORS[config].wiring;
    this.notch = ROTORS[config].notch;
    this.pos = charToIndex(initialPosition);
    this.ring = charToIndex(ringSetting);
  }

  isAtNotch() {
    return this.notch.includes(indexToChar(this.pos));
  }

  step() {
    this.pos = (this.pos + 1) % 26;
  }

  forward(cIndex) {
    let shift = this.pos - this.ring;
    let index = (cIndex + shift + 26) % 26;
    let charMapped = this.wiring[index];
    let outIndex = charToIndex(charMapped);
    return (outIndex - shift + 26) % 26;
  }

  backward(cIndex) {
    let shift = this.pos - this.ring;
    let index = (cIndex + shift + 26) % 26;
    let charMapped = indexToChar(index);
    let wireIndex = this.wiring.indexOf(charMapped);
    return (wireIndex - shift + 26) % 26;
  }
}

class EnigmaMachine {
  constructor(rotorConfigs, positions, plugboardPairs, reflectorConfig = "B") {
    this.left = new Rotor(rotorConfigs[0], positions[0]);
    this.middle = new Rotor(rotorConfigs[1], positions[1]);
    this.right = new Rotor(rotorConfigs[2], positions[2]);
    this.reflector = REFLECTORS[reflectorConfig];

    this.plugboard = {};
    for (let i = 0; i < ALPHABET.length; i++) {
      this.plugboard[ALPHABET[i]] = ALPHABET[i];
    }

    let pairs = plugboardPairs.split(" ").filter((p) => p.length === 2);
    for (let pair of pairs) {
      let p1 = pair[0].toUpperCase();
      let p2 = pair[1].toUpperCase();
      this.plugboard[p1] = p2;
      this.plugboard[p2] = p1;
    }
  }

  stepRotors() {
    let doubleStep = this.middle.isAtNotch();

    if (this.right.isAtNotch() || doubleStep) {
      if (doubleStep) {
        this.left.step();
      }
      this.middle.step();
    }
    this.right.step();
  }

  processChar(c) {
    if (!ALPHABET.includes(c)) return c;

    this.stepRotors();

    // Plugboard In
    c = this.plugboard[c];

    let cIndex = charToIndex(c);

    // Rotors Forward
    cIndex = this.right.forward(cIndex);
    cIndex = this.middle.forward(cIndex);
    cIndex = this.left.forward(cIndex);

    // Reflector
    cIndex = charToIndex(this.reflector[cIndex]);

    // Rotors Backward
    cIndex = this.left.backward(cIndex);
    cIndex = this.middle.backward(cIndex);
    cIndex = this.right.backward(cIndex);

    // Plugboard Out
    c = indexToChar(cIndex);
    c = this.plugboard[c];

    return c;
  }
}

/**
 *
 * @param {string} text
 * @param {object} config { rotors: ["I", "II", "III"], positions: ["A", "B", "C"], plugboard: "AB CD" }
 */
export function processEnigma(text, config) {
  if (!text) return "";
  let cleaned = text.toUpperCase();

  const machine = new EnigmaMachine(
    config.rotors || ["I", "II", "III"],
    config.positions || ["A", "A", "A"],
    config.plugboard || "",
    "B",
  );

  let result = "";
  for (let i = 0; i < cleaned.length; i++) {
    const c = cleaned[i];
    if (ALPHABET.includes(c)) {
      result += machine.processChar(c);
    } else {
      result += c; // Keep spaces and punctuation
    }
  }
  return result;
}

// Enigma encrypt and decrypt are exactly the same operation
export function enigmaEncrypt(text, config) {
  return processEnigma(text, config);
}

export function enigmaDecrypt(text, config) {
  return processEnigma(text, config);
}
