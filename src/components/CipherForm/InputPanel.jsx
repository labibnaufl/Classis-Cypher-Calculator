import React from "react";
import { generatePlayfairMatrix } from "../../utils/playfair";

const InputPanel = ({ cipherState }) => {
  const { activeCipher, text, setText, keys, updateKey } = cipherState;

  const handleTextChange = (e) => {
    setText(e.target.value.toUpperCase());
  };

  const renderKeyInputs = () => {
    switch (activeCipher) {
      case "vigenere":
        return (
          <div className="flex flex-col gap-2 mt-4">
            <label className="text-xl font-black uppercase tracking-tighter bg-black text-white px-2 py-1 inline-block w-max">
              Keyword
            </label>
            <input
              type="text"
              className="bg-white border-4 border-black p-3 text-black font-black text-xl focus:outline-none focus:bg-[#ffcc00] uppercase transition-colors"
              value={keys.vigenere.keyword}
              onChange={(e) =>
                updateKey(
                  "vigenere",
                  "keyword",
                  e.target.value.toUpperCase().replace(/[^A-Z]/g, ""),
                )
              }
              placeholder="e.g. SECRET"
            />
          </div>
        );

      case "affine":
        return (
          <div className="flex flex-col sm:flex-row gap-6 mt-4">
            <div className="flex flex-col gap-2 flex-1">
              <label className="text-xl font-black uppercase tracking-tighter bg-black text-white px-2 py-1 inline-block w-max">
                Multiplier (a)
              </label>
              <input
                type="number"
                min="1"
                max="25"
                className="bg-white border-4 border-black p-3 text-black font-black text-xl focus:outline-none focus:bg-[#3a86ff] focus:text-white transition-colors"
                value={keys.affine.a}
                onChange={(e) => {
                  let val = e.target.value;
                  if (val !== "") {
                    val = Math.max(1, Math.min(25, parseInt(val)));
                  }
                  updateKey("affine", "a", val);
                }}
              />
              <span className="text-sm font-bold bg-[#ffcc00] px-2 py-1 border-2 border-black inline-block mt-2">
                Coprime w/ 26
              </span>
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <label className="text-xl font-black uppercase tracking-tighter bg-black text-white px-2 py-1 inline-block w-max">
                Shift (b)
              </label>
              <input
                type="number"
                min="0"
                max="25"
                className="bg-white border-4 border-black p-3 text-black font-black text-xl focus:outline-none focus:bg-[#ff5e3a] transition-colors"
                value={keys.affine.b}
                onChange={(e) => {
                  let val = e.target.value;
                  if (val !== "") {
                    val = Math.max(0, Math.min(25, parseInt(val)));
                  }
                  updateKey("affine", "b", val);
                }}
              />
            </div>
          </div>
        );

      case "playfair":
        const pfGrid = generatePlayfairMatrix(keys.playfair.keyword);
        return (
          <div className="flex flex-col xl:flex-row gap-8 items-start mt-4">
            <div className="flex flex-col gap-2 flex-1 w-full">
              <label className="text-xl font-black uppercase tracking-tighter bg-black text-white px-2 py-1 inline-block w-max">
                Keyword
              </label>
              <input
                type="text"
                className="bg-white border-4 border-black p-3 text-black font-black text-xl focus:outline-none focus:bg-[#38b000] focus:text-white uppercase transition-colors w-full"
                value={keys.playfair.keyword}
                onChange={(e) =>
                  updateKey(
                    "playfair",
                    "keyword",
                    e.target.value.toUpperCase().replace(/[^A-Z]/g, ""),
                  )
                }
                placeholder="e.g. MONARCHY"
              />
              <span className="text-sm font-bold bg-[#ff5e3a] text-white px-2 py-1 border-2 border-black inline-block mt-2">
                I & J Combined
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 bg-white p-4 border-4 border-black bauhaus-shadow-sm">
              <span className="text-sm font-black text-black uppercase tracking-tighter bg-[#ffcc00] px-2 border-2 border-black mb-2">
                Matrix
              </span>
              {pfGrid.map((row, i) => (
                <div key={i} className="flex gap-1">
                  {row.map((char, j) => (
                    <div
                      key={j}
                      className="w-10 h-10 flex items-center justify-center bg-black text-white font-black text-lg hover:bg-[#8338ec] transition-colors cursor-crosshair"
                    >
                      {char}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        );

      case "hill":
        const size = keys.hill.size;
        const matrix = keys.hill.matrix;

        const changeSize = (newSize) => {
          updateKey("hill", "size", newSize);
          updateKey("hill", "matrix", Array(newSize * newSize).fill(0));
        };

        const changeMatrixVal = (index, val) => {
          let newMat = [...matrix];
          newMat[index] = val === "" ? 0 : parseInt(val) % 26 || 0;
          updateKey("hill", "matrix", newMat);
        };

        return (
          <div className="flex flex-col gap-6 mt-4">
            <div className="flex gap-4">
              <button
                onClick={() => changeSize(2)}
                className={`flex-1 py-2 font-black text-lg border-4 border-black uppercase transition-colors ${size === 2 ? "bg-[#38b000] text-white bauhaus-shadow-sm" : "bg-white text-black hover:bg-gray-100"}`}
              >
                2x2 Array
              </button>
              <button
                onClick={() => changeSize(3)}
                className={`flex-1 py-2 font-black text-lg border-4 border-black uppercase transition-colors ${size === 3 ? "bg-[#ff5e3a] text-white bauhaus-shadow-sm" : "bg-white text-black hover:bg-gray-100"}`}
              >
                3x3 Array
              </button>
            </div>

            <div
              className={`grid gap-3 w-max p-6 bg-white border-4 border-black bauhaus-shadow-sm`}
              style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
            >
              {matrix.map((val, idx) => (
                <input
                  key={idx}
                  type="number"
                  className="w-20 h-16 text-center bg-[#f6f5f3] border-4 border-black text-black font-black text-2xl focus:outline-none focus:bg-[#3a86ff] focus:text-white transition-colors"
                  value={val}
                  onChange={(e) => changeMatrixVal(idx, e.target.value)}
                />
              ))}
            </div>
          </div>
        );

      case "enigma":
        return (
          <div className="flex flex-col gap-8 mt-4">
            <div className="flex flex-wrap gap-6">
              {["Left", "Middle", "Right"].map((posStr, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-3 bg-white p-4 border-4 border-black flex-1 min-w-[140px] bauhaus-shadow-sm position-relative"
                >
                  <span className="text-lg font-black bg-black text-[#ffcc00] px-2 py-0.5 inline-block w-max uppercase tracking-tighter">
                    {posStr} Rotor
                  </span>

                  <select
                    className="bg-[#f6f5f3] text-black border-4 border-black font-black text-xl p-2 outline-none focus:bg-[#8338ec] focus:text-white transition-colors"
                    value={keys.enigma.rotors[i]}
                    onChange={(e) => {
                      let newR = [...keys.enigma.rotors];
                      newR[i] = e.target.value;
                      updateKey("enigma", "rotors", newR);
                    }}
                  >
                    {["I", "II", "III", "IV", "V"].map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>

                  <div className="flex items-center justify-between mt-2 pt-2 border-t-4 border-black">
                    <span className="font-bold text-black uppercase text-sm">
                      Position
                    </span>
                    <input
                      className="w-12 h-12 bg-black text-center text-white font-black text-2xl border-4 border-black focus:outline-none focus:bg-[#ff5e3a] p-0 uppercase"
                      maxLength="1"
                      value={keys.enigma.positions[i]}
                      onChange={(e) => {
                        let val = e.target.value
                          .toUpperCase()
                          .replace(/[^A-Z]/g, "");
                        if (val) {
                          let newPos = [...keys.enigma.positions];
                          newPos[i] = val;
                          updateKey("enigma", "positions", newPos);
                        }
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2 p-4 border-4 border-black bg-[#ffcc00] bauhaus-shadow-sm">
              <label className="text-xl font-black uppercase tracking-tighter text-black w-max">
                Plugboard{" "}
                <span className="text-sm bg-black text-white px-2 py-0.5 ml-2">
                  Pairs
                </span>
              </label>
              <input
                type="text"
                className="bg-white border-4 border-black p-3 text-black font-black text-xl focus:outline-none focus:bg-black focus:text-white uppercase transition-colors placeholder:text-gray-300 placeholder:font-bold"
                value={keys.enigma.plugboard}
                onChange={(e) =>
                  updateKey(
                    "enigma",
                    "plugboard",
                    e.target.value.toUpperCase().replace(/[^A-Z\s]/g, ""),
                  )
                }
                placeholder="AB CD EF"
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Plaintext Input Box */}
      <div className="relative">
        <label className="absolute -top-4 left-4 text-2xl font-black bg-[#ff5e3a] text-black border-4 border-black px-4 py-1 uppercase tracking-tighter">
          Input.
        </label>
        <textarea
          className="w-full bg-white border-4 border-black bauhaus-shadow p-6 pt-10 text-black font-black text-2xl focus:outline-none focus:bg-[#f6f5f3] transition-colors resize-none h-48 uppercase leading-tight"
          placeholder="ENTER PLAINTEXT..."
          value={text}
          onChange={handleTextChange}
        />
      </div>

      {/* Configuration Area */}
      <div className="relative border-4 border-black p-6 pt-8 bg-white bauhaus-shadow mt-4">
        <div className="absolute -top-5 right-4 bg-black text-white px-4 py-1 font-black text-xl uppercase tracking-tighter border-2 border-black rotate-2 shadow-[4px_4px_0px_#ffcc00]">
          Config // {activeCipher}
        </div>
        {renderKeyInputs()}
      </div>
    </div>
  );
};

export default InputPanel;
