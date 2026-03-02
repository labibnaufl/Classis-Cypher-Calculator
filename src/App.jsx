import React from "react";
import Navbar from "./components/Layout/Navbar";
import Footer from "./components/Layout/Footer";
import CipherSelector from "./components/CipherForm/CipherSelector";
import InputPanel from "./components/CipherForm/InputPanel";
import OutputPanel from "./components/CipherForm/OutputPanel";
import { useCipher } from "./hooks/useCipher";

function App() {
  const cipherState = useCipher();

  return (
    <div className="min-h-screen flex flex-col font-sans relative overflow-hidden">
      {/* Removed Decorative Shapes */}

      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-12 max-w-6xl relative z-10">
        {/* Editorial Header */}
        <div className="mb-12 border-l-8 border-black pl-6">
          <h2 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none text-black">
            CipherGrid :
            <br />
            <span className="text-[#3a86ff]">Kalkulator </span>
            <span className="text-[#ff003c]">
              {" "}
              Kriptografi Klasik
            </span>
          </h2>
          <p className="mt-6 text-xl font-bold max-w-xl bg-white p-4 border-2 border-black bauhaus-shadow-sm">
            Aplikasi berbasis web untuk menyandikan dan memecahkan pesan
            menggunakan lima algoritma kriptografi klasik: Vigenere, Affine,
            Playfair, Hill, dan Enigma.
          </p>
        </div>

        <div className="bg-white border-4 border-black bauhaus-shadow p-6 md:p-10 mb-20 relative">
          <CipherSelector
            activeCipher={cipherState.activeCipher}
            setActiveCipher={cipherState.setActiveCipher}
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <InputPanel cipherState={cipherState} />
            <OutputPanel cipherState={cipherState} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
