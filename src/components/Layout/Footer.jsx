import React from "react";

const Footer = () => {
  return (
    <footer className="w-full py-12 mt-auto border-t-8 border-black flex flex-col md:flex-row items-center justify-between px-12 bg-[#3a86ff] text-black">
      <h2 className="text-4xl font-black tracking-tighter uppercase mb-4 md:mb-0">
        Encrypt
        <br />
        The World.
      </h2>
      <div className="text-right font-bold uppercase text-sm">
        <p className="bg-white inline-block px-2 border-2 border-black">
          © {new Date().getFullYear()} CipherCalc
        </p>
        <p className="mt-2 text-black mix-blend-overlay">
          Educational Tool // V1.0
        </p>
      </div>
    </footer>
  );
};

export default Footer;
