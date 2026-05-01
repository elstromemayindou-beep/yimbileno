import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navItems = [
  { label: 'Accueil', path: '/' },
  { label: 'À Propos', path: '/about' },
  { label: 'Artistes', path: '/artists' },
  { label: 'Médias', path: '/media' },
  { label: 'Événements', path: '/events' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 overflow-hidden ${
        scrolled 
          ? "bg-white/70 backdrop-blur-2xl border-b border-brand-gold/10 py-6" 
          : "bg-transparent py-10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between relative z-20">
        <Link to="/" className="flex items-center space-x-4 group">
          <motion.div 
            whileHover={{ rotate: 5 }}
            className="w-16 h-16 relative flex items-center justify-center transition-all duration-700"
          >
            <img 
              src="/images/logo.png" 
              alt="Yimbiléno Gospel Logo" 
              className="w-full h-full object-contain logo-glow"
              onError={(e) => {
                // Fallback to text if image fails to load
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement!.innerHTML = '<div class="w-12 h-12 bg-brand-gold rounded-[1rem] flex items-center justify-center font-display font-black text-white text-xl shadow-lg shadow-brand-gold/20">YG</div>';
              }}
            />
          </motion.div>
          <span className="font-serif italic text-2xl tracking-tighter text-brand-warm-grey">
            Yimbiléno <span className="text-brand-gold font-normal">Gospel</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`nav-link text-xs tracking-[0.3em] ${
                location.pathname === item.path ? "text-brand-gold font-black" : ""
              }`}
            >
              {item.label}
              {location.pathname === item.path && (
                <motion.div 
                   layoutId="nav-underline"
                   className="absolute -bottom-2 left-0 w-full h-[1.5px] bg-brand-gold"
                />
              )}
            </Link>
          ))}
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link to="/reserve" className="btn-primary py-3 px-8 text-[10px]">
              S'inscrire
            </Link>
          </motion.div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-premium text-brand-warm-grey"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[40] md:hidden"
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-[50%] max-w-[200px] h-full bg-brand-cream z-[50] md:hidden flex flex-col shadow-2xl border-l border-congo-green/10"
            >
              <div className="sticky top-0 bg-brand-cream/80 backdrop-blur-md z-10 p-6 flex justify-between items-center border-b border-brand-gold/5">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-congo-green" />
                  <div className="w-2 h-2 rounded-full bg-congo-yellow" />
                  <div className="w-2 h-2 rounded-full bg-congo-red" />
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-brand-warm-grey shadow-sm hover:text-congo-red transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                <div className="flex flex-col gap-6 py-4">
                  {navItems.map((item, i) => (
                    <motion.div
                      key={item.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link 
                        to={item.path} 
                        onClick={() => setIsOpen(false)}
                        className="text-lg font-serif italic text-brand-warm-grey hover:text-congo-green transition-colors block"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-4"
                  >
                    <Link 
                      to="/reserve" 
                      onClick={() => setIsOpen(false)}
                      className="bg-congo-green text-white py-3 px-4 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] w-full block text-center shadow-lg shadow-congo-green/20"
                    >
                      S'inscrire
                    </Link>
                  </motion.div>
                </div>
              </div>

              <div className="p-6 border-t border-brand-gold/10 bg-brand-cream">
                <p className="text-[8px] font-black uppercase tracking-[0.2em] text-brand-warm-grey/30">
                  © 2026 YG
                </p>
              </div>

              {/* Decorative background for mobile nav sidebar */}
              <div className="absolute bottom-[-5%] right-[-5%] w-32 h-32 bg-congo-green/5 blur-3xl rounded-full pointer-events-none" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
