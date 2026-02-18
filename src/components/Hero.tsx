// src/components/Hero.tsx
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Zap, Target, Lock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Hero() {
  const { t } = useTranslation();
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section className="relative h-screen min-h-[900px] w-full flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0 w-full h-full bg-black/90 pointer-events-none z-[-1]">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10"
            style={{
              width: Math.random() * 4 + 1 + 'px',
              height: Math.random() * 4 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="w-full max-w-5xl relative z-10 space-y-8"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-xs font-mono text-blue-400 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          SYSTEM ONLINE // V2.0 BETA
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-white/90 to-white/20 select-none"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {t('hero.title1')}<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
            {t('hero.title2')}
          </span>
        </motion.h1>

        <motion.p 
          className="max-w-xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed font-light"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <button className="group relative px-8 py-4 rounded-full bg-white text-black font-semibold overflow-hidden transition-all hover:scale-105 active:scale-95">
            <span className="relative z-10 flex items-center gap-2">
              {t('hero.cta1')} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </button>
          <button className="px-8 py-4 rounded-full border border-white/10 text-white font-medium hover:bg-white/5 transition-colors backdrop-blur-sm">
            {t('hero.cta2')}
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 text-left">
           {[
             { title: t('features.routing'), Icon: Target, desc: t('features.routing.desc') },
             { title: 'NFC Encryption', Icon: Lock, desc: 'Military-grade AES-256 encryption for physical asset tags.' },
             { title: 'Instant Analytics', Icon: Zap, desc: 'Real-time heatmaps, dwell time tracking, and conversion funnels.' }
           ].map(({title, Icon, desc}, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.6 + (i * 0.1) }}
               className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors backdrop-blur-md group"
             >
               <Icon className="w-8 h-8 text-purple-500 mb-4 group-hover:text-purple-400 transition-colors" />
               <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
               <p className="text-sm text-gray-400">{desc}</p>
             </motion.div>
           ))}
        </div>
      </motion.div>
    </section>
  );
}
