import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-brand-warm-grey text-white pt-48 pb-16 px-10 rounded-t-[5rem] relative overflow-hidden">
      {/* National Color Strip */}
      <div className="absolute top-0 left-0 w-full h-[3px] flex z-20">
        <div className="h-full w-1/3 bg-congo-green" />
        <div className="h-full w-1/3 bg-congo-yellow" />
        <div className="h-full w-1/3 bg-congo-red" />
      </div>
      
      {/* Decorative accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-brand-gold/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-20 lg:gap-32 mb-40">
          <div className="md:col-span-6">
            <Link to="/" className="flex items-center space-x-6 mb-12 group">
              <div className="w-24 h-24 relative flex items-center justify-center transition-all duration-700 group-hover:scale-110">
                <img 
                  src="/logo.png" 
                  alt="Yimbiléno Gospel Logo" 
                  className="w-full h-full object-contain logo-glow"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.innerHTML = '<div class="w-16 h-16 bg-white rounded-[1.5rem] flex items-center justify-center font-display font-black text-brand-gold text-2xl shadow-2xl">YG</div>';
                  }}
                />
              </div>
              <span className="display-title font-medium text-3xl tracking-tighter uppercase italic">
                YIMBILÉNO <span className="text-brand-gold">GOSPEL</span>
              </span>
            </Link>
            <p className="text-2xl text-white/40 max-w-md mb-16 leading-relaxed font-light font-serif italic">
              Une plateforme dédiée à la gloire de Dieu et à l'excellence musicale. 
              Favoriser l'unité par la louange à Brazzaville.
            </p>
            <div className="flex space-x-10">
              {[
                { Icon: Facebook, url: '#' },
                { Icon: Youtube, url: '#' },
                { Icon: Instagram, url: 'https://instagram.com/yimbileno_gospel' },
                { Icon: MessageCircle, url: 'https://wa.me/242061234567' }
              ].map(({ Icon, url }, i) => (
                <motion.a 
                  key={i}
                  href={url} 
                  target={url !== '#' ? "_blank" : undefined}
                  rel={url !== '#' ? "noreferrer" : undefined}
                  whileHover={{ y: -5, color: '#C68E5A' }}
                  className="text-white/30 transition-colors"
                >
                  <Icon size={32} strokeWidth={1.5} />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-gold mb-12">Navigation</h4>
            <ul className="space-y-8 text-[11px] font-bold uppercase tracking-[0.3em] text-white/30">
              <li><Link to="/artists" className="hover:text-white transition-colors">Les Voix</Link></li>
              <li><Link to="/media" className="hover:text-white transition-colors">La Galerie</Link></li>
              <li><Link to="/events" className="hover:text-white transition-colors">L'Agenda</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Notre Histoire</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-gold mb-12">Contact</h4>
            <ul className="space-y-12 text-white/40 font-light text-lg">
              <li className="flex items-start gap-6">
                <MapPin className="shrink-0 text-brand-gold/50" size={24} />
                <span className="text-sm leading-relaxed uppercase tracking-widest font-black">Brazzaville, <br /> Rép. du Congo</span>
              </li>
              <li className="flex items-start gap-6">
                <Mail className="shrink-0 text-brand-gold/50" size={24} />
                <span className="text-sm leading-relaxed uppercase tracking-widest font-black">louange@yimbileno.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-12 text-[9px] font-black uppercase tracking-[0.5em] text-white/10">
          <div>© {new Date().getFullYear()} YIMBILÉNO GOSPEL. FAIT À BRAZZAVILLE.</div>
          <div className="flex space-x-16">
            <Link to="/privacy" className="hover:text-white transition-colors uppercase">Confidentialité</Link>
            <Link to="/terms" className="hover:text-white transition-colors uppercase">Mentions Légales</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
