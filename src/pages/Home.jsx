import { motion as Motion } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";

export default function Home() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#ffb3b3]/10 blur-[120px] rounded-full -mr-40 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#ffb3b3]/5 blur-[120px] rounded-full -ml-40 -mb-20"></div>
      </div>

      <div className="container max-w-4xl text-center relative z-20 px-6">
        {/* Minimalist Badge */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-black/5 rounded-full bg-white/50 backdrop-blur-sm"
        >
          <div className="w-2 h-2 bg-[#ffb3b3] rounded-full animate-pulse"></div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-gray-500 font-medium">
            Disponible pour de nouveaux projets
          </span>
        </Motion.div>

        {/* Main Heading */}
        <Motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-5xl md:text-8xl font-bold tracking-tight text-black mb-6"
        >
          Asmae <span className="text-[#ffb3b3]">El Hadri</span>
        </Motion.h1>

        {/* Subtitle */}
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mb-8"
        >
          <p className="text-xl md:text-2xl font-light text-gray-600 mb-4 uppercase tracking-[0.3em]">
            Développeuse Web Junior
          </p>
          <div className="flex items-center justify-center gap-3 text-xs text-gray-400 uppercase tracking-widest font-medium">
            <span>Laravel</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>React</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>JavaScript</span>
          </div>
        </Motion.div>

        {/* Description */}
        <Motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Passionnée par le design épuré et le code performant.
          Je conçois des expériences numériques modernes, fluides et intuitives.
        </Motion.p>

        {/* CTA Buttons */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-6"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group px-10 py-4 bg-black text-white text-xs tracking-[0.2em] uppercase font-bold rounded-full hover:bg-gray-900 transition-all duration-300 flex items-center gap-2 shadow-lg shadow-black/10"
          >
            Voir mes projets
          </a>
          <button
            onClick={scrollToContact}
            className="group px-10 py-4 border border-black/10 text-black text-xs tracking-[0.2em] uppercase font-bold rounded-full hover:border-black transition-all duration-300 flex items-center gap-2"
          >
            Me Contacter
          </button>
        </Motion.div>

        {/* Scroll Indicator */}
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <Motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-gray-300"
          >
            <ArrowDown size={16} />
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}
