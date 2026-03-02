import React from "react";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between p-6 md:px-12 bg-transparent border-b-4 border-black sticky top-0 z-50 mix-blend-multiply backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <div className="flex flex-col">
          <h1 className="text-2xl font-black uppercase tracking-tighter text-black">
            CLASSIC CYPHER CALCULATOR
          </h1>
          <p className="text-sm font-bold uppercase tracking-tight text-black/60">
            BY Naufal Labib Nugroho (21120123130109)
          </p>
        </div>
      </div>
      <div className="hidden sm:block text-sm font-bold uppercase tracking-tigh text-black border-2 border-black px-4 py-1 bauhaus-shadow-hover transition-transform bg-[#ffcc00] cursor-pointer">
        Tools // 05
      </div>
    </nav>
  );
};

export default Navbar;
