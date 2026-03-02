import React from "react";

const ciphers = [
  { id: "vigenere", name: "VIGENERE", color: "#ff5e3a" }, // Orange
  { id: "affine", name: "AFFINE", color: "#3a86ff" }, // Blue
  { id: "playfair", name: "PLAYFAIR", color: "#ffcc00" }, // Yellow
  { id: "hill", name: "HILL MAT", color: "#38b000" }, // Green
  { id: "enigma", name: "ENIGMA", color: "#8338ec" }, // Purple
];

const CipherSelector = ({ activeCipher, setActiveCipher }) => {
  return (
    <div className="mb-8">
      <h3 className="text-2xl font-black uppercase mb-4 tracking-tight border-b-4 border-black inline-block pb-1">
        Algorithm Select
      </h3>
      <div className="flex flex-wrap gap-4 mt-2">
        {ciphers.map((cipher) => {
          const isActive = activeCipher === cipher.id;
          return (
            <button
              key={cipher.id}
              onClick={() => setActiveCipher(cipher.id)}
              className={`
                flex-1 min-w-[120px] py-3 px-2 font-black text-lg uppercase tracking-tight
                transition-all duration-200 border-4 border-black
                ${isActive ? "bauhaus-shadow text-white" : "bg-white text-black hover:bg-gray-100 bauhaus-shadow-hover"}
              `}
              style={isActive ? { backgroundColor: cipher.color } : {}}
            >
              {cipher.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CipherSelector;
