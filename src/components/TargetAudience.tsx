// src/components/TargetAudience.tsx
import { motion } from 'framer-motion';
import { Building2, Briefcase, Car } from 'lucide-react';

const segments = [
  {
    title: "Agencies & Print",
    desc: "For those who craft brands. Zero tolerance for errors, maximum impact.",
    icon: Building2
  },
  {
    title: "Tech Executives",
    desc: "Networking as an investment instrument. Data-driven first impressions.",
    icon: Briefcase
  },
  {
    title: "Luxury Real Estate",
    desc: "Interactive object intelligence that elevates property value.",
    icon: Car
  }
];

export function TargetAudience() {
  return (
    <section className="py-24 bg-zinc-950 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-white mb-6"
            >
              Designed for the <span className="text-blue-500">Exceptional.</span>
            </motion.h2>
            <p className="text-gray-400 text-lg mb-8">
              NexLink AI is the "Rolls-Royce" of data transfer tools. We serve professionals who demand perfection in every interaction.
            </p>
            <button className="text-blue-400 hover:text-blue-300 font-medium flex items-center gap-2">
              Explore Enterprise Solutions &rarr;
            </button>
          </div>
          
          <div className="md:w-1/2 grid gap-4">
            {segments.map(({ title, desc, icon: Icon }, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">{title}</h4>
                  <p className="text-gray-400 text-sm">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
