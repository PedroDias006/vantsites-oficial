"use client";

import { Check } from 'lucide-react';

export function Pricing() {
  return (
    <section id="pricing" className="px-6 md:px-12 max-w-5xl mx-auto py-32 text-center border-t border-slate-200 font-sans">
      <span className="text-blue-600 font-bold text-xs uppercase tracking-widest mb-4 block">Investimento</span>
      <h2 className="text-4xl md:text-5xl font-black mb-6 text-slate-900 tracking-tighter">O preço de ser invisível é maior.</h2>
      <p className="text-slate-500 mb-16 max-w-xl mx-auto text-lg leading-relaxed">
        O design amador custa clientes todos os dias. Invista em uma plataforma construída para dominar o seu mercado.
      </p>

      <div className="grid md:grid-cols-2 gap-8 text-left mt-10 items-center">
        
        {/* CARD 1 (Branco) */}
        <div className="p-10 md:p-14 rounded-[3rem] bg-white border border-slate-200 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-shadow flex flex-col h-full">
          <div>
            <h3 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">Página de Conversão</h3>
            <p className="text-slate-500 font-medium mb-12">Estrutura de venda direta e captação.</p>
          </div>
          
          <ul className="space-y-6 text-slate-600 mb-14 flex-1 font-medium">
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-600 shrink-0" strokeWidth={3}/> 
              UI/UX focado em Conversão
            </li>
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-600 shrink-0" strokeWidth={3}/> 
              Copywriting Estratégico
            </li>
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-600 shrink-0" strokeWidth={3}/> 
              Otimização de Velocidade
            </li>
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-600 shrink-0" strokeWidth={3}/> 
              Design Responsivo Premium
            </li>
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-600 shrink-0" strokeWidth={3}/> 
              Entrega Rápida e Direta
            </li>
          </ul>
          
          <button 
            onClick={() => window.dispatchEvent(new Event("open-lead-modal"))}
            className="block w-full text-center py-5 rounded-full border-2 border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white transition-all font-bold uppercase tracking-widest text-xs"
          >
            Iniciar Projeto
          </button>
        </div>

        {/* CARD 2 (Preto / Recomendado) */}
        <div className="p-10 md:p-14 rounded-[3rem] bg-gradient-to-b from-slate-900 to-slate-950 text-white relative shadow-2xl shadow-blue-900/20 scale-100 md:scale-105 z-10 border border-slate-800 flex flex-col h-full">
          <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-black px-6 py-2.5 rounded-bl-3xl uppercase tracking-widest">Recomendado</div>
          
          {/* Glow Sutil */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 blur-[80px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            <h3 className="text-3xl font-black mb-3 tracking-tight">Sistema Autoridade</h3>
            <p className="text-slate-400 font-medium mb-12">Para empresas que lideram o setor.</p>
          </div>
          
          <ul className="space-y-6 text-slate-300 mb-14 flex-1 font-medium relative z-10">
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-500 shrink-0" strokeWidth={3}/> 
              Múltiplas Páginas Premium
            </li>
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-500 shrink-0" strokeWidth={3}/> 
              Arquitetura SEO Avançada
            </li>
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-500 shrink-0" strokeWidth={3}/> 
              Integração com CRMs e APIs
            </li>
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-500 shrink-0" strokeWidth={3}/> 
              Animações Complexas
            </li>
            <li className="flex gap-4 items-center">
              <Check size={20} className="text-blue-500 shrink-0" strokeWidth={3}/> 
              Suporte e Manutenção Dedicada
            </li>
          </ul>
          
          <button 
            onClick={() => window.dispatchEvent(new Event("open-lead-modal"))}
            className="block w-full text-center py-5 rounded-full bg-blue-600 text-white hover:bg-blue-500 transition-all font-bold uppercase tracking-widest text-xs shadow-xl shadow-blue-600/30 relative z-10"
          >
            Agendar Reunião
          </button>
        </div>
      </div>
    </section>
  );
}