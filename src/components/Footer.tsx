"use client";

import { ArrowUpRight, Instagram, Mail, Phone } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#020617] text-slate-300 py-20 border-t border-white/5 relative overflow-hidden font-sans">
      {/* Glow Sutil de Fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-[95rem] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Coluna 1: Marca e Slogan */}
          <div className="col-span-1 md:col-span-5 lg:col-span-6">
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-black text-white tracking-tighter">
                Vant<span className="text-blue-500">Sites.</span>
              </span>
            </Link>
            <p className="text-slate-400 text-lg leading-relaxed max-w-sm mb-8 font-light">
              Construindo ecossistemas digitais de alta performance para marcas que não aceitam o segundo lugar.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/vantsitesweb/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-blue-600/20 hover:-translate-y-1"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              {/* ATUALIZADO: Link do WhatsApp com número novo */}
              <a 
                href="https://wa.me/5531997200932?text=Olá,%20estava%20vendo%20o%20site%20da%20VantSites%20e%20gostaria%20de%20um%20orçamento%20para%20um%20projeto%20High-Ticket." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-500 hover:text-white transition-all duration-300 shadow-lg hover:shadow-blue-600/20 hover:-translate-y-1"
                aria-label="WhatsApp"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Coluna 2: Navegação Rápida */}
          <div className="col-span-1 md:col-span-3 lg:col-span-3">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6 opacity-80">Navegação</h4>
            <ul className="space-y-4">
              <li>
                <Link href="#work" className="text-slate-400 hover:text-blue-400 transition-colors inline-flex items-center gap-2 text-sm font-medium">
                  Portfólio <ArrowUpRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-slate-400 hover:text-blue-400 transition-colors inline-flex items-center gap-2 text-sm font-medium">
                  Metodologia <ArrowUpRight size={14} />
                </Link>
              </li>
              <li>
                <Link href="#about" className="text-slate-400 hover:text-blue-400 transition-colors inline-flex items-center gap-2 text-sm font-medium">
                  Sobre Nós <ArrowUpRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Contatos Diretos */}
          <div className="col-span-1 md:col-span-4 lg:col-span-3">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6 opacity-80">Contato Direto</h4>
            <ul className="space-y-4">
              <li>
                {/* ATUALIZADO: Link e texto do telefone */}
                <a href="https://wa.me/5531997200932" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 text-slate-400 hover:text-white transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 group-hover:text-blue-400 transition-all">
                    <Phone size={16} />
                  </div>
                  <span className="font-mono text-sm">(31) 99720-0932</span>
                </a>
              </li>
              <li>
                {/* ATUALIZADO: Link e texto do email */}
                <a href="mailto:vantsite2000@gmail.com" className="group flex items-center gap-4 text-slate-400 hover:text-white transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:bg-blue-500/20 group-hover:border-blue-500/30 group-hover:text-blue-400 transition-all">
                    <Mail size={16} />
                  </div>
                  <span className="font-mono text-xs">vantsite2000@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Linha de Copyright (Dinâmica, atualiza o ano sozinha) */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-500 text-sm font-medium">
            &copy; {currentYear} VantSites. Todos os direitos reservados.
          </p>
          <div className="flex gap-8 text-sm text-slate-500 font-medium">
            <Link href="#" className="hover:text-white transition-colors">Termos de Serviço</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}