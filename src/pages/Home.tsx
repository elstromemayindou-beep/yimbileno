import { motion } from 'framer-motion';
import { Play, Heart, Users, Music, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Hero from '../components/sections/Hero';

const features = [
  {
    icon: Heart,
    title: "Adoration Puissante",
    desc: "Des moments de cœur à cœur avec le créateur."
  },
  {
    icon: Users,
    title: "Communauté Solidaire",
    desc: "Une famille unie par la foi et l'amour du gospel."
  },
  {
    icon: Music,
    title: "Talents Mis en Avant",
    desc: "Promouvoir les voix qui inspirent Brazzaville."
  }
];

const testimonials = [
  {
    name: "Grâce M.",
    role: "Chantre",
    text: "Une expérience spirituelle unique. Yimbiléno a changé ma vision de la louange collective.",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=120&h=120&fit=crop"
  },
  {
    name: "Jean-Pierre T.",
    role: "Direction de Chœur",
    text: "La qualité des médleys est époustouflante. L'onction est palpable dans chaque session.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: "easeInOut" }
  }
};

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      <Hero />

      {/* Philosophy Section */}
      <section className="py-40 px-6 max-w-7xl mx-auto relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543739225-c72c05954830?auto=format&fit=crop&q=80')] bg-fixed bg-center opacity-[0.02] grayscale pointer-events-none" />
        
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {features.map((feature, i) => (
            <motion.div 
              key={i}
              variants={itemVariants}
              className="premium-card p-10 md:p-16 flex flex-col items-center text-center group cursor-default"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-[2rem] bg-brand-soft-gold/30 flex items-center justify-center text-brand-gold mb-8 md:mb-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl shadow-brand-gold/5">
                <feature.icon className="w-10 h-10 md:w-12 md:h-12" strokeWidth={1.5} />
              </div>
              <h3 className="display-title italic text-lg md:text-3xl text-brand-warm-grey mb-6">{feature.title}</h3>
              <p className="text-brand-warm-grey/60 leading-relaxed text-sm md:text-xl font-light">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Featured Content / Video Preview */}
      <section className="py-48 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-warm-grey z-0" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-gold/5 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-24 gap-12 text-white">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="max-w-2xl"
            >
              <span className="section-label bg-white/10 text-brand-gold border-white/5">Digital Sanctuary</span>
              <h2 className="display-title text-3xl md:text-[100px] mb-8 italic leading-[0.95] text-white">
                Vibrer au son <br /> du <span className="text-brand-gold italic">Ciel</span>
              </h2>
              <p className="text-white/50 text-base md:text-2xl font-light leading-relaxed">
                Revivez les moments de grâce pure. Nos sessions sont conçues pour 
                élever l'âme et célébrer l'unité en Jésus.
              </p>
            </motion.div>
            <motion.div
               whileHover={{ scale: 1.05 }}
               whileTap={{ scale: 0.95 }}
            >
              <Link to="/media" className="btn-primary flex items-center gap-4 bg-white text-brand-warm-grey hover:bg-brand-gold hover:text-white">
                Toute la galerie <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[1, 2, 3].map((v) => (
              <motion.div 
                key={v}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: v * 0.1, duration: 0.8 }}
                className="group relative rounded-[3.5rem] overflow-hidden aspect-[4/5] bg-brand-warm-grey/50 shadow-3xl border-4 border-white/5 transition-all hover:translate-y-[-12px]"
              >
                <img 
                   src={`https://images.unsplash.com/photo-${v === 1 ? '1501612722273-df32ba3e76ea' : v === 2 ? '1514525253361-bee8a187499b' : '1508700115892-45ecd05ae2ad'}?w=600&fit=crop`} 
                   alt="Session Preview"
                   className="absolute inset-0 w-full h-full object-cover grayscale-[0.4] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2000ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-warm-grey via-brand-warm-grey/20 to-transparent opacity-80" />
                
                <div className="absolute inset-0 flex items-center justify-center z-20 scale-90 group-hover:scale-100 transition-transform duration-700">
                  <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center border border-white/20 group-hover:bg-brand-gold group-hover:border-brand-gold transition-all duration-500">
                    <Play size={48} fill="currentColor" className="ml-1" />
                  </div>
                </div>
                
                <div className="absolute bottom-12 left-12 right-12 z-20">
                  <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-gold mb-4 block">Médley Live</span>
                  <h4 className="display-title text-4xl italic text-white leading-tight">Yimbiléno Vol. {v}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Editorial */}
      <section className="py-48 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-24 lg:gap-32">
          <div className="md:w-1/3">
            <span className="section-label">Voices</span>
            <h2 className="display-title text-3xl md:text-8xl italic text-brand-warm-grey mb-12">
              Ce que dit <br /> la <span className="text-brand-gold italic">famille</span>
            </h2>
            <div className="h-[2px] w-24 bg-brand-gold/30 mb-8" />
            <p className="text-sm md:text-xl text-brand-warm-grey/60 font-light leading-relaxed">
              La puissance de l'adoration ne se mesure pas en sons, mais en cœurs transformés.
            </p>
          </div>
          
          <div className="md:w-2/3 grid grid-cols-1 gap-12">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col md:flex-row gap-12 items-center md:items-start p-16 bg-white rounded-[4rem] shadow-premium border border-white"
              >
                <img src={t.image} alt={t.name} className="w-32 h-32 rounded-full object-cover border-8 border-brand-soft-gold shadow-xl" />
                <div className="flex-grow pt-4">
                  <p className="text-2xl italic text-brand-warm-grey/70 mb-10 font-serif leading-relaxed">"{t.text}"</p>
                  <div className="flex flex-col">
                    <h5 className="font-display font-black uppercase tracking-[0.3em] text-brand-gold text-[12px]">{t.name}</h5>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-warm-grey/30 mt-2">{t.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hyper CTA */}
      <section className="py-64 px-6 relative overflow-hidden text-center bg-brand-warm-grey border-t border-brand-gold/10 rounded-t-[10rem]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80" 
            alt="Worship Background" 
            className="w-full h-full object-cover opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-warm-grey via-brand-warm-grey/60 to-brand-warm-grey" />
        </div>
        
        <div className="max-w-5xl mx-auto relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="section-label mx-auto mb-16 text-brand-gold border-brand-gold/20">Engagement</span>
            <h2 className="display-title text-4xl md:text-[160px] mb-16 italic leading-[0.85] tracking-tighter text-white">
              Rejoins <br /> la <span className="text-brand-gold italic">Louange</span>
            </h2>
            <p className="text-base md:text-2xl font-light mb-24 text-white/50 max-w-2xl mx-auto uppercase tracking-[0.1em]">
              Une place t'attend au cœur de la prochaine adoration. Viens comme tu es.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/reserve" className="btn-primary px-24 py-8 text-xl shadow-premium hover:shadow-[0_45px_100px_-20px_rgba(198,142,90,0.3)] duration-700 bg-white text-brand-warm-grey hover:bg-brand-gold hover:text-white">
                S'inscrire gratuitement
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
