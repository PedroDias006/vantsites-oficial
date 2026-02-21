import { Hero } from "@/components/Hero";
import { Metodo } from "@/components/Metodo";
import { Pricing } from "@/components/Pricing";
import { Work } from "@/components/Work";

export default function Home() {
  return (
    <main className="bg-[#f8f9fa] min-h-screen pb-40 overflow-x-hidden">
      <Hero />
      <Metodo />
      <Work />
      <Pricing />
    </main>
  );
}