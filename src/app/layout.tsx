import { Footer } from "@/components/Footer";
import { LeadModal } from "@/components/LeadModal";
import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VantSites. | Engenharia de Alta Conversão",
  description: "Construímos monopólios visuais através de engenharia de performance com Next.js.",
  openGraph: {
    title: "VantSites.",
    description: "Design que impressiona. Código que domina.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} bg-[#f8f9fa] text-slate-900 selection:bg-blue-600 selection:text-white font-sans overflow-x-hidden`}>
        
        <Navbar />
        
        {/* O conteúdo das suas páginas entra aqui */}
        {children}
        
        {/* O Footer fecha a página com chave de ouro */}
        <Footer />
        
        {/* Elementos flutuantes globais */}
        <WhatsAppButton />
        <LeadModal />
        
      </body>
    </html>
  );
}