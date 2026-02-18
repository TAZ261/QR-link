// src/components/Header.tsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { AuthModal } from './AuthModal';
import { Dashboard } from './Dashboard';

export function Header() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [dashboardOpen, setDashboardOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'uk' : 'en');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"
      )}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 animate-pulse" />
            <span className="text-xl font-bold tracking-tighter text-white">NexLink AI</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {['features', 'solutions', 'pricing', 'about'].map((item) => (
              <a key={item} href={`#${item}`} className="text-sm text-gray-400 hover:text-white transition-colors capitalize">
                {t(`nav.${item}`)}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className="text-sm text-gray-400 hover:text-white transition-colors uppercase font-mono"
            >
              {i18n.language}
            </button>
            
            {user ? (
              <button 
                onClick={() => setDashboardOpen(true)}
                className="flex items-center gap-2 text-sm text-white hover:text-gray-300 transition-colors"
              >
                <User className="w-4 h-4" />
                {t('dashboard.title')}
              </button>
            ) : (
              <button 
                onClick={() => setAuthOpen(true)}
                className="text-sm text-white hover:text-gray-300 transition-colors"
              >
                {t('nav.signin')}
              </button>
            )}

            <button className="group flex items-center gap-2 bg-white text-black px-5 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
              {t('nav.getaccess')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-black border-b border-white/10 p-6 md:hidden flex flex-col gap-4 shadow-2xl"
            >
              {['features', 'solutions', 'pricing', 'about'].map((item) => (
                <a key={item} href="#" className="text-gray-400 hover:text-white text-lg capitalize">
                  {t(`nav.${item}`)}
                </a>
              ))}
              <div className="h-px bg-white/10 my-2" />
              <button onClick={() => setAuthOpen(true)} className="text-white text-left">{t('nav.signin')}</button>
              <button onClick={toggleLanguage} className="text-white text-left uppercase">{i18n.language === 'en' ? 'Українська' : 'English'}</button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AuthModal 
        isOpen={authOpen} 
        onClose={() => setAuthOpen(false)} 
        onAuthSuccess={(u) => {
          setUser(u);
          setAuthOpen(false);
          setDashboardOpen(true);
        }}
      />

      {dashboardOpen && user && (
        <Dashboard 
          user={user} 
          onClose={() => setDashboardOpen(false)} 
        />
      )}
    </>
  );
}
