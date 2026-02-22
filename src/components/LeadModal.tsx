"use client";

import { Send, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

export function LeadModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [nome, setNome] = useState("");
  const [area, setArea] = useState("");

  // Fica escutando quando algum botão pede para abrir o modal
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener("open-lead-modal", handleOpen);
    return () => window.removeEventListener("open-lead-modal", handleOpen);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Monta a mensagem mágica
    const text = `Olá, Júlio! Meu nome é *${nome}*, atuo na área de *${area}* e gostaria de iniciar um projeto High-End com a VantSites.`;
    const url = `https://wa.me/5531997200932?text=${encodeURIComponent(text)}`;
    
    // Abre o WhatsApp e fecha o modal
    window.open(url, "_blank");
    setIsOpen(false);
    setNome("");
    setArea("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Fundo escuro com blur */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      ></div>

      {/* A Caixa de Vidro (O Formulário) */}
      <div className="relative w-full max-w-md bg-white rounded-[2rem] shadow-[0_20px_60px_rgba(0,0,0,0.1)] p-8 md:p-10 z-10 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Botão de Fechar */}
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors"
        >
          <X size={18} />
        </button>

        <div className="mb-8">
          <h3 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Aplicação.</h3>
          <p className="text-slate-500 text-sm leading-relaxed">
            Preencha rapidamente para um atendimento técnico e focado no seu mercado.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
              Seu Nome
            </label>
            <input 
              type="text" 
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              placeholder="Ex: João Silva"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
              Sua Área de Atuação
            </label>
            <input 
              type="text" 
              required
              value={area}
              onChange={(e) => setArea(e.target.value)}
              placeholder="Ex: Advocacia, Odontologia, Imobiliária..."
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-slate-400"
            />
          </div>

          <button 
            type="submit"
            className="w-full flex items-center justify-center gap-2 mt-4 py-4 rounded-2xl bg-blue-600 text-white font-black text-sm uppercase tracking-widest hover:bg-blue-500 hover:shadow-xl hover:shadow-blue-600/30 transition-all hover:-translate-y-1"
          >
            Avançar para o WhatsApp <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}