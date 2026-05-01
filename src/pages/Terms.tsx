import { motion } from 'motion/react';

export default function Terms() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-32 pb-24 px-6 max-w-4xl mx-auto"
    >
      <h1 className="font-display font-black text-4xl uppercase mb-8">Mentions Légales</h1>
      <div className="prose prose-invert max-w-none space-y-6 text-white/70">
        <p>
          Le site Yimbiléno Gospel est une plateforme dédiée à la promotion du gospel à Brazzaville, Congo.
        </p>
        <h2 className="text-xl font-bold text-white uppercase mt-8">Propriété et Droits</h2>
        <p>
          Tous les contenus (textes, logos, visuels) sont la propriété de Yimbiléno Gospel, sauf mention contraire 
          concernant les artistes et groupes présentés qui conservent leurs droits respectifs.
        </p>
        <h2 className="text-xl font-bold text-white uppercase mt-8">Hébergement</h2>
        <p>
          Le site est hébergé via les services Cloud Run.
        </p>
        <h2 className="text-xl font-bold text-white uppercase mt-8">Responsabilité</h2>
        <p>
          Yimbiléno Gospel s'efforce de fournir des informations exactes mais ne saurait être tenu responsable des 
          erreurs ou omissions dans le calendrier des événements.
        </p>
      </div>
    </motion.div>
  );
}
