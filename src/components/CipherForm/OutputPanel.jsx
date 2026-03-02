import React from "react";
import { Copy } from "lucide-react";

const OutputPanel = ({ cipherState }) => {
  const { result, error, processEncryption } = cipherState;

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
    }
  };

  return (
    <div className="flex flex-col gap-8 h-full">
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-6 mt-2 lg:mt-0">
        <button
          onClick={() => processEncryption(true)}
          className="w-full flex-1 flex items-center justify-center bg-[#3a86ff] text-black border-4 border-black py-4 font-black text-2xl uppercase tracking-tighter bauhaus-shadow hover:bg-white hover:text-[#3a86ff] transition-all active:translate-y-1 active:shadow-none"
        >
          Encrypt_
        </button>
        <button
          onClick={() => processEncryption(false)}
          className="w-full flex-1 flex items-center justify-center bg-[#ff5e3a] text-black border-4 border-black py-4 font-black text-2xl uppercase tracking-tighter bauhaus-shadow hover:bg-white hover:text-[#ff5e3a] transition-all active:translate-y-1 active:shadow-none"
        >
          Decrypt_
        </button>
      </div>

      {/* Output Display */}
      <div className="relative flex-grow mt-4 flex flex-col">
        <label className="absolute -top-4 right-4 text-2xl font-black bg-[#38b000] text-black border-4 border-black px-4 py-1 uppercase tracking-tighter z-10">
          Output.
        </label>

        {error ? (
          <div className="w-full h-full min-h-[220px] bg-white border-4 border-black bauhaus-shadow p-6 pt-10 text-black flex flex-col items-center justify-center text-center relative overflow-hidden">
            <div className="bg-[#ffcc00] border-4 border-black p-4 z-10 w-full">
              <span className="font-black text-4xl block mb-2">ERROR</span>
              <p className="text-xl font-bold uppercase">{error}</p>
            </div>
          </div>
        ) : (
          <div className="relative h-full flex flex-col flex-grow">
            <textarea
              readOnly
              className="w-full h-full flex-grow min-h-[220px] bg-black border-4 border-black bauhaus-shadow p-6 text-white font-black text-3xl focus:outline-none resize-none break-words uppercase leading-none selection:bg-[#ff5e3a] selection:text-black"
              placeholder="_"
              value={result}
            />
            {result && (
              <button
                onClick={handleCopy}
                className="absolute bottom-4 right-4 bg-[#8338ec] text-white border-4 border-black px-4 py-2 font-black uppercase text-lg shadow-[4px_4px_0px_#fff] hover:bg-white hover:text-black transition-colors flex items-center gap-2"
              >
                <Copy size={20} className="stroke-[3px]" /> <span>Copy</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputPanel;
