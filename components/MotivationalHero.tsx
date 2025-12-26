
import React, { useState, useEffect, useCallback } from 'react';
import { getMotivationalQuote } from '../services/geminiService';

interface Props {
  authorName: string;
}

const FALLBACK_QUOTES = [
  "A felicidade não é a ausência de problemas, é a habilidade de lidar com eles.",
  "O sentido da vida é dar sentido à vida.",
  "Floresça onde a vida te plantar.",
  "Onde há um 'porquê', suporta-se quase qualquer 'como'.",
  "Sua saúde mental é uma prioridade, não um luxo.",
  "Pequenos passos todos os dias levam a grandes destinos.",
  "A logoterapia nos ensina que somos livres para escolher nossa atitude.",
  "O otimismo é a fé que leva à realização."
];

const MotivationalHero: React.FC<Props> = ({ authorName }) => {
  const [quote, setQuote] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(true);

  const fetchQuote = useCallback(async () => {
    setLoading(true);
    setFade(false);
    
    // Smooth transition effect
    setTimeout(async () => {
      try {
        const q = await getMotivationalQuote(authorName);
        if (q && q.length > 5) {
          setQuote(q);
        } else {
          setQuote(FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)]);
        }
      } catch {
        setQuote(FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)]);
      } finally {
        setLoading(false);
        setFade(true);
      }
    }, 300);
  }, [authorName]);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#6366f1] via-[#a855f7] to-[#ec4899] py-20 md:py-32 px-6 rounded-b-[3rem] md:rounded-b-[5rem] shadow-2xl">
      {/* Animated Floating Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-300/30 rounded-full mix-blend-screen filter blur-[80px] animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] bg-cyan-300/30 rounded-full mix-blend-screen filter blur-[80px] animate-blob animation-delay-2000"></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-white/20 rounded-full mix-blend-overlay filter blur-[60px] animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-5 py-2 mb-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white text-[10px] font-black uppercase tracking-[0.3em] shadow-inner">
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-300 animate-pulse"></span>
          Inspiração do Dia
        </div>

        <div className={`transition-all duration-700 transform ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h1 className="text-3xl md:text-6xl lg:text-7xl font-black text-white mb-10 drop-shadow-2xl leading-[1.1] tracking-tight">
            {loading ? (
              <span className="opacity-40 italic font-light animate-pulse">Buscando luz para hoje...</span>
            ) : (
              <span className="relative">
                <span className="absolute -left-6 -top-4 text-4xl opacity-40">“</span>
                {quote}
                <span className="absolute -right-6 bottom-0 text-4xl opacity-40">”</span>
              </span>
            )}
          </h1>
        </div>

        <div className="flex flex-col items-center gap-8">
          <p className="text-white/80 text-base md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Compartilhando bem-estar e propósito com 
            <span className="text-white font-black block md:inline md:ml-2 underline decoration-yellow-300 decoration-4 underline-offset-4 uppercase tracking-tighter">
              Ricardo de Faria Barros
            </span>
          </p>

          <button 
            onClick={fetchQuote}
            disabled={loading}
            className="group flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full border border-white/30 text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 active:scale-95 disabled:opacity-50 shadow-lg"
          >
            <svg 
              className={`w-4 h-4 transition-transform duration-500 ${loading ? 'animate-spin' : 'group-hover:rotate-180'}`} 
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {loading ? 'Sincronizando...' : 'Nova Dose de Ânimo'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default MotivationalHero;
