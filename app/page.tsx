"use client";

import { useEffect, useState } from "react";
import {
  motion,
  Variants,
  useScroll,
  useTransform,
  useMotionValue,
  AnimatePresence,
} from "framer-motion";
import Particles from "react-tsparticles";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const { scrollY } = useScroll();
  const yBg = useTransform(scrollY, [0, 500], [0, -150]);
  const yMid = useTransform(scrollY, [0, 500], [0, -80]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent) {
    const { clientX, clientY } = e;
    mouseX.set((clientX - window.innerWidth / 2) / 40);
    mouseY.set((clientY - window.innerHeight / 2) / 40);
  }

  const fadeSmooth: Variants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 1.2 } },
  };

  if (loading) {
    return (
      <motion.div 
        exit={{ y: "-100%" }} 
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden"
      >
        <motion.div
          className="absolute h-[1px] w-full bg-linear-to-r from-transparent via-orange-400 to-transparent"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative">
          <motion.h1 className="text-6xl md:text-8xl font-black tracking-[12px] flex">
            {"STRATUS".split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                className="text-slate-900"
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
          <motion.div 
            className="absolute inset-0 bg-linear-to-r from-transparent via-white/60 to-transparent w-20 skew-x-12"
            animate={{ x: ["-100%", "400%"] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
          />
        </div>
        <div className="absolute bottom-20 w-40 h-[2px] bg-slate-100 overflow-hidden">
          <motion.div className="h-full bg-orange-500" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }} />
        </div>
        <motion.p className="absolute bottom-12 text-slate-400 text-xs font-medium tracking-widest uppercase">
          Carregando Ultra Velocidade
        </motion.p>
      </motion.div>
    );
  }

  const planos = [
    { nome: "200 Mega", preco: "79,90", instalacao: "4x de R$30,00", beneficios: ["Skeelo"] },
    { nome: "500 Mega ULTRA", preco: "89,90", instalacao: "4x de R$30,00", beneficios: ["Skeelo"] },
    { nome: "600 Mega + WiFi Plus", preco: "99,90", instalacao: "Incluso", beneficios: ["Skeelo"], destaque: true },
    { nome: "700 Mega ULTRA", preco: "99,90", instalacao: "Grátis", beneficios: ["Skeelo"] },
    { nome: "700 Mega + SKY Light", preco: "114,90", instalacao: "Grátis", beneficios: ["TV + Light"] },
    { nome: "800 Mega + Globoplay", preco: "124,90", instalacao: "Grátis", beneficios: ["Globoplay", "Skeelo"] },
    { nome: "1 GIGA", preco: "149,90", instalacao: "Grátis", beneficios: ["Ultra velocidade"] },
  ];

  const faqs = [
    { q: "A internet da Stratus é fibra óptica?", a: "Sim! Utilizamos tecnologia 100% fibra óptica de ponta a ponta, garantindo a máxima estabilidade e ultra velocidade para sua navegação." },
    { q: "Qual o prazo de instalação?", a: "O prazo médio para instalação é de 24h a 48h úteis, após a confirmação da viabilidade técnica." },
    { q: "Como recebo minha fatura?", a: "Sua fatura é enviada mensalmente via e-mail e WhatsApp, além de estar disponível na Central do Assinante." }
  ];

  return (
    <main onMouseMove={handleMouseMove} className="bg-[#f8fafc] text-slate-900 min-h-screen relative overflow-x-hidden scroll-smooth">
      
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h2 className="text-2xl font-black text-orange-500 tracking-tighter">STRATUS</h2>
          
          <div className="hidden lg:flex gap-8 font-bold text-sm uppercase tracking-widest text-slate-600">
            <a href="#home">Home</a>
            <a href="#sobre">Cidades</a>
            <a href="#planos">Planos</a>
            <a href="#faq">Dúvidas</a>
            <a href="#contato">Contato</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://central.stratustelecom.hubsoft.com.br/" target="_blank" className="bg-orange-500 text-white px-4 py-2 rounded-xl font-bold text-xs uppercase shadow-md">
              Central <span className="hidden sm:inline">do Assinante</span>
            </a>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden flex flex-col gap-1.5 focus:outline-none p-2">
              <span className={`h-0.5 w-6 bg-slate-900 transition-all ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
              <span className={`h-0.5 w-6 bg-slate-900 ${isMenuOpen ? "opacity-0" : ""}`}></span>
              <span className={`h-0.5 w-6 bg-slate-900 transition-all ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden bg-white border-t border-slate-50 overflow-hidden">
              <div className="flex flex-col p-6 gap-4 font-bold text-slate-600 uppercase text-sm">
                <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
                <a href="#sobre" onClick={() => setIsMenuOpen(false)}>Cidades</a>
                <a href="#planos" onClick={() => setIsMenuOpen(false)}>Planos</a>
                <a href="#faq" onClick={() => setIsMenuOpen(false)}>Dúvidas</a>
                <a href="#contato" onClick={() => setIsMenuOpen(false)}>Contato</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="relative z-10">
        <motion.section id="home" style={{ y: yMid }} variants={fadeSmooth} initial="hidden" animate="show" className="text-center pt-44 pb-20 px-6">
          <h1 className="text-6xl md:text-7xl font-extrabold text-slate-900 leading-tight tracking-tighter">Internet de <br/> Outro Nível ⚡</h1>
          <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg italic">Fibra óptica estável para você navegar sem interrupções.</p>
        </motion.section>

        <section id="sobre" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black italic text-slate-900 tracking-tighter inline-block relative">Onde <span className="text-orange-500">Atendemos</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[120px]">
            {[
              { nome: "Campo Belo", icon: "🏢", col: "sm:col-span-2 md:col-span-2", row: "md:row-span-2", destaque: true },
              { nome: "Lavras", icon: "📍", col: "sm:col-span-2 md:col-span-2", row: "md:row-span-1" },
              { nome: "Candeias", icon: "📍" }, { nome: "Perdões", icon: "📍" },
              { nome: "Aguanil", icon: "📍" }, { nome: "Santana do Jacaré", icon: "📍" },
              { nome: "Ijaci", icon: "📍" }, { nome: "Ingai", icon: "📍" },
            ].map((item, i) => (
              <div key={i} className={`rounded-[2rem] p-6 border flex flex-col justify-end transition-all ${item.destaque ? "bg-slate-900 text-white shadow-2xl" : "bg-white"} ${item.col} ${item.row}`}>
                <h3 className="font-black text-xl tracking-tighter">{item.icon} {item.nome}</h3>
              </div>
            ))}
          </div>
        </section>

        <section id="planos" className="px-6 py-24 bg-slate-50">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {planos.map((plano, i) => {
              const [inteiro, decimal] = plano.preco.split(",");
              return (
                <div key={i} className={`p-8 rounded-3xl border transition-all ${plano.destaque ? "bg-blue-600 text-white shadow-2xl scale-105" : "bg-white text-slate-900"}`}>
                  <h3 className="text-2xl font-bold">{plano.nome}</h3>
                  <div className="mt-6 flex items-baseline"><span className="text-lg font-medium">R$</span><span className="text-5xl font-black">{inteiro}</span><span className="text-xl">,{decimal}</span></div>
                  <p className="text-xs mt-2 font-bold opacity-60">Instalação: {plano.instalacao}</p>
                  <div className="mt-6 space-y-3 border-t border-slate-100/20 pt-6">
                    {plano.beneficios.map((b, i) => <p key={i} className="flex items-center gap-2 text-sm font-medium">✓ {b}</p>)}
                  </div>
                  <a href="https://wa.me/5535998224200" className={`mt-8 block text-center py-4 rounded-xl font-bold ${plano.destaque ? "bg-white text-blue-600" : "bg-orange-500 text-white"}`}>Contratar</a>
                </div>
              );
            })}
          </div>
        </section>

        <section id="faq" className="py-24 px-6 max-w-3xl mx-auto">
          <h2 className="text-4xl font-black italic text-center mb-12">Dúvidas Frequentes</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} className="w-full p-6 text-left flex justify-between items-center font-bold text-slate-800">
                  {faq.q} <span>{activeFaq === i ? "−" : "+"}</span>
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="px-6 pb-6 text-slate-500 text-sm">
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        <section id="contato" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-4 max-h-[600px] overflow-y-auto pr-2">
              <h2 className="text-4xl font-black italic mb-8">Nossas Unidades</h2>
              {[
                { cidade: "Campo Belo (Sede)", end: "R. João Fernandes Santiago, 905", tel: "(35) 3831-7373" },
                { cidade: "Campo Belo (Loja)", end: "Av. Afonso Pena, 795", tel: "(35) 3831-7373" },
                { cidade: "Candeias", end: "Av. 17 de Dezembro, 182", tel: "(35) 3831-7373" },
                { cidade: "Lavras", end: "R. Misseno de Pádua, 822", tel: "(35) 3831-7373" },
                { cidade: "Perdões", end: "R. Dr. Francisco Martins de Andrade, 05", tel: "(35) 3831-7373" },
              ].map((loc, i) => (
                <div key={i} className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm">
                  <h4 className="font-black text-slate-900">{loc.cidade}</h4>
                  <p className="text-sm text-slate-500">{loc.end}</p>
                  <p className="text-xs font-bold text-orange-500 mt-2">{loc.tel}</p>
                </div>
              ))}
            </div>
            <div className="lg:col-span-2 h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
              <iframe src="https://maps.google.com/?cid=8844701775287114381&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQ" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"></iframe>
            </div>
          </div>
        </section>

        <footer className="bg-slate-900 text-white py-12 text-center">
          <h2 className="text-2xl font-black text-orange-500 mb-4">STRATUS</h2>
          <p className="text-slate-500 text-xs font-black uppercase">© 2026 Stratus Telecomunicações</p>
        </footer>

        <a href="https://wa.me/5535998224200" className="fixed bottom-6 right-6 bg-green-500 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-3xl z-50">💬</a>
      </div>
    </main>
  );
}