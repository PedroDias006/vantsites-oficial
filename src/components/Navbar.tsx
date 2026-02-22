"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-6 w-full z-50 flex justify-center pointer-events-none px-4">
      <div 
        className={`
          pointer-events-auto flex items-center gap-6 md:gap-8
          transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${scrolled 
            ? "bg-white/95 backdrop-blur-2xl border border-slate-200/80 shadow-[0_20px_40px_rgba(0,0,0,0.08)] px-6 py-2.5 rounded-full scale-95" 
            : "bg-white/85 backdrop-blur-xl border border-white/80 shadow-lg px-8 py-3.5 rounded-[2rem] scale-100"}
        `}
      >
        
        <div className="flex items-center gap-3">
          <Image 
            src="/logotipo.jpg" 
            alt="VantSites Logo" 
            width={36} 
            height={36} 
            className="rounded-xl object-cover shadow-sm border border-slate-200" 
          />
          <span className="text-slate-900 font-black tracking-tight text-xl hidden sm:block">
            VantSites<span className="text-blue-600">.</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          <a href="#metodo" className="px-4 py-2 text-[11px] font-black text-slate-800 uppercase tracking-widest hover:text-blue-600 hover:bg-blue-50/50 rounded-full transition-all duration-300">
            Método
          </a>
          <a href="#work" className="px-4 py-2 text-[11px] font-black text-slate-800 uppercase tracking-widest hover:text-blue-600 hover:bg-blue-50/50 rounded-full transition-all duration-300">
            Projetos
          </a>
          <a href="#pricing" className="px-4 py-2 text-[11px] font-black text-slate-800 uppercase tracking-widest hover:text-blue-600 hover:bg-blue-50/50 rounded-full transition-all duration-300">
            Planos
          </a>
        </nav>

        <button
          onClick={() => window.dispatchEvent(new Event("open-lead-modal"))}
          className="
            px-6 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest
            bg-slate-900 text-white
            hover:bg-blue-600 hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:-translate-y-0.5
            transition-all duration-300
          "
        >
          Iniciar Projeto
        </button>
        
      </div>
    </header>
  );
}