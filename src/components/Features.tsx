// src/components/Features.tsx
import { motion } from 'framer-motion';
import { Smartphone, Globe, Share2, Shield, BarChart3, Palette } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

export function Features() {
  const { t } = useTranslation();
  
  const features = [
    {
      title: t('features.routing'),
      description: t('features.routing.desc'),
      icon: Globe,
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Instant CRM Bridge",
      description: "Seamlessly push leads to HubSpot, Salesforce, or Notion the moment a contact is exchanged.",
      icon: Share2,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Analytics 2.0",
      description: "Deep insights with heatmaps, interaction time tracking, and scroll depth analysis.",
      icon: BarChart3,
      color: "from-amber-500 to-orange-500"
    },
    {
      title: "NFC Encryption",
      description: "Military-grade data protection for physical tags, ensuring corporate contacts remain secure.",
      icon: Shield,
      color: "from-emerald-500 to-green-500"
    },
    {
      title: "AI Design Engine",
      description: "Generative AI that creates QR designs perfectly matching your brand guidelines.",
      icon: Palette,
      color: "from-rose-500 to-red-500"
    },
    {
      title: "Universal Touchpoint",
      description: "A single intelligent point of contact bridging physical cards and digital profiles.",
      icon: Smartphone,
      color: "from-indigo-500 to-blue-500"
    }
  ];

  return (
    <section id="features" className="py-32 relative bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-900/10 to-black pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 mb-6">
            {t('features.title')}
          </h2>
          <p className="text-xl text-gray-400">
            {t('features.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ title, description, icon: Icon, color }, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group overflow-hidden relative"
            >
              <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity bg-gradient-to-br", color)} />
              
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-br", color)}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
