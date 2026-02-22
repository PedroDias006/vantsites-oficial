"use client";

import { motion } from "framer-motion";

export function Metodo() {
  return (
    <section
      id="metodo"
      className="relative py-40 px-6 bg-[#F3F5F8] overflow-hidden"
    >
      {/* Glow branco sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.8),rgba(243,245,248,1)_60%)]" />

      <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-24 items-center">

        {/* ================= LEFT SIDE ================= */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="rounded-2xl border border-white/40 bg-gradient-to-br from-[#0f172a] to-[#0b0f19] p-12 shadow-[0_20px_80px_rgba(0,0,0,0.15)]">

            <div className="flex items-center justify-between mb-10">
              <span className="text-xs uppercase tracking-[0.3em] text-blue-400">
                Core Infrastructure
              </span>

              <span className="text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                Status: Online
              </span>
            </div>

            <div className="font-mono text-sm text-white/60 space-y-3">
              <p>{"<NextJS runtime='edge' />"}</p>
              <p>{"<LCP target='0.4s' />"}</p>
              <p>{"<TTFB optimized='true' />"}</p>
              <p>{"<CLS score='0.00' />"}</p>
              <p>{"<Ownership level='full' />"}</p>
              <p>{"<Infra scaling='auto' />"}</p>
            </div>

            <div className="mt-12 border-t border-white/5 pt-8 grid grid-cols-3 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-white">0.4s</p>
                <p className="text-white/40 text-xs mt-2">LCP Médio</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">100</p>
                <p className="text-white/40 text-xs mt-2">Lighthouse</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">99%</p>
                <p className="text-white/40 text-xs mt-2">Uptime</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= RIGHT SIDE ================= */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="space-y-14"
        >
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-blue-600 mb-6">
              Arquitetura Proprietária
            </div>

            <h2 className="text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight text-slate-900">
              Não montamos.
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-500">
                Arquitetamos sistemas.
              </span>
            </h2>

            <p className="mt-8 text-slate-600 text-lg leading-relaxed max-w-xl">
              Templates limitam crescimento. Plataformas fechadas criam dependência.
              Nós projetamos infraestruturas digitais próprias,
              onde performance, soberania e escala são parte do código — não plugins.
            </p>
          </div>

          <div className="border-t border-slate-200" />

          <div className="space-y-10">

            <div>
              <h3 className="text-slate-900 text-lg font-semibold">
                Performance como vantagem competitiva
              </h3>
              <p className="text-slate-600 mt-3 text-sm leading-relaxed max-w-md">
                Cada milissegundo impacta conversão. Nossa engenharia prioriza
                renderização otimizada e entrega via Edge.
              </p>
            </div>

            <div>
              <h3 className="text-slate-900 text-lg font-semibold">
                Soberania técnica total
              </h3>
              <p className="text-slate-600 mt-3 text-sm leading-relaxed max-w-md">
                Código proprietário, deploy sob seu controle,
                sem dependência de plataformas fechadas.
              </p>
            </div>

            <div>
              <h3 className="text-slate-900 text-lg font-semibold">
                Escala preparada desde o início
              </h3>
              <p className="text-slate-600 mt-3 text-sm leading-relaxed max-w-md">
                Estrutura preparada para tráfego elevado e crescimento contínuo
                sem refatorações emergenciais.
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}