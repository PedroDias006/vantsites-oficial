"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 text-center overflow-hidden bg-[#0B0F19]">
      
      {/* Fundo arquitetônico */}
      <div className="absolute inset-0 z-0">

        {/* Luz radial principal */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(59,130,246,0.25),rgba(11,15,25,1)_60%)]" />

        {/* Glow secundário */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-500/10 blur-[140px] rounded-full" />

        {/* Grid técnico sutil */}
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:60px_60px]" />

      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-5xl space-y-10 pt-24"
      >
        
        {/* Badge minimal */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <span className="text-[10px] uppercase tracking-[0.25em] text-blue-400 font-semibold">
            Arquitetura de Conversão
          </span>
        </div>

        {/* Headline refinada */}
        <h1 className="text-6xl md:text-[7.5rem] leading-[0.9] font-extrabold tracking-[-0.04em] text-white">
          Vendas.
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">
            Não Likes.
          </span>
        </h1>

        {/* Subheadline mais sofisticada */}
        <p className="text-white/60 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium">
          Design que posiciona. Engenharia que converte.
          Construímos sistemas digitais de alta performance
          para marcas que querem dominar seus mercados.
        </p>

        {/* CTA minimal global */}
        <div className="pt-6 flex justify-center">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 bg-white text-black px-12 py-5 rounded-xl font-semibold text-sm hover:bg-blue-500 hover:text-white transition-all duration-300"
          >
            Explorar Estudos de Caso
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>
      </motion.div>
    </section>
  );
}