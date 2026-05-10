import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolio';
import { ArrowRight, Terminal } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] pointer-events-none"></div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6 text-emerald-600 font-mono text-sm uppercase tracking-wider"
          >
            <Terminal size={16} />
            <span>Hello, World!</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-8"
          >
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-surface shadow-xl shadow-emerald-500/10">
              <img 
                src={personalInfo.avatar} 
                alt={personalInfo.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-full"></div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tighter text-[#2C2C2C]"
          >
            Hi, 我是 <span className="text-emerald-500">{personalInfo.name}</span>
            <br />
            <span className="text-[#757575] text-4xl md:text-5xl mt-2 block">{personalInfo.role}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-[#888888] mb-10 max-w-2xl font-light leading-relaxed"
          >
            {personalInfo.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center gap-2 px-8 py-4 bg-[#2C2C2C] text-white font-semibold rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-lg"
            >
              <div className="absolute inset-0 w-full h-full bg-emerald-500 opacity-0 group-hover:opacity-20 transition-opacity"></div>
              <span>查看研究成果</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-surface hover:bg-[#F5F5F5] border border-[#E0E0E0] text-[#4A4A4A] font-semibold rounded-full transition-all hover:border-[#84A59D] hover:scale-105 active:scale-95 shadow-sm"
            >
              联系我
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}