"use client";

import { projects } from '@/lib/projects';
import { motion } from 'framer-motion';
import { Activity, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

export function Work() {
  return (
    <section id="work" className="relative z-10 px-4 md:px-8 max-w-[95rem] mx-auto py-32">
      <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 px-4">
        <div className="max-w-3xl">
          <span className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
            <Activity size={18} />
            Track Record Comprovado
          </span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 leading-tight">
            Aspiracional. <br/> <span className="text-slate-400">Inevitável.</span>
          </h2>
        </div>
        <p className="text-slate-500 font-medium max-w-sm text-lg leading-relaxed pb-3">
          Não desenhamos telas bonitinhas. Construímos ecossistemas digitais focados em conversão implacável.
        </p>
      </div>

      <div className="space-y-16 md:space-y-32">
        {projects.map((item, i) => {
          const isEven = i % 2 === 0;
          return (
            <motion.div
              key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}
              className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} bg-white rounded-[3rem] md:rounded-[4rem] border border-slate-200 shadow-[0_20px_60px_rgb(0,0,0,0.03)] hover:shadow-[0_40px_80px_rgba(37,99,235,0.07)] overflow-hidden group transition-all duration-700`}
            >
              <div className="w-full lg:w-5/12 p-10 md:p-16 lg:p-20 flex flex-col justify-center relative z-20 bg-white">
                <span className="inline-block text-[11px] font-black text-slate-500 uppercase tracking-widest mb-6">{item.category}</span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-[1.1] group-hover:text-blue-600 transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-lg md:text-xl leading-relaxed mb-12">{item.desc}</p>
                
                <div className="flex gap-8 md:gap-12 mb-12 pb-12 border-b border-slate-100">
                  {item.stats.map((stat, idx) => (
                    <div key={idx}>
                      <div className="text-3xl md:text-4xl font-black text-slate-900">{stat.value}</div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-slate-900 font-bold text-sm uppercase tracking-widest hover:text-blue-600 transition-colors">
                    <span className="border-b-2 border-slate-900 group-hover:border-blue-600 pb-1 transition-colors">Ver Estudo Completo</span>
                    <ArrowUpRight size={20} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>

              <div className={`w-full lg:w-7/12 relative min-h-[400px] lg:min-h-[700px] ${item.mockupBg} overflow-hidden flex items-end justify-center pt-20 px-8 lg:px-16`}>
                <div className="relative w-full max-w-2xl bg-[#0f172a] rounded-t-2xl md:rounded-t-[2rem] shadow-2xl transform transition-transform duration-[1.5s] ease-out group-hover:-translate-y-12 group-hover:scale-105 border-t border-l border-r border-slate-800/50 flex flex-col overflow-hidden">
                  <div className="h-10 md:h-12 w-full border-b border-white/5 flex items-center px-4 md:px-6 gap-2 bg-[#1e293b]">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]"></div>
                  </div>
                  
                  {/* AQUI ESTÁ A MUDANÇA: Removemos o botão e a sobreposição */}
                  <div className="relative w-full h-[350px] lg:h-[550px] bg-slate-900 overflow-hidden">
                    <Image 
                      src={item.image} 
                      alt={item.title} 
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      // Mantivemos apenas o zoom suave e o aumento de brilho no hover
                      className="object-cover object-top opacity-95 group-hover:opacity-100 transform transition-transform duration-1000 group-hover:scale-105" 
                    />
                  </div>
                  
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}