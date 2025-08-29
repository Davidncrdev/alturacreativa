import { motion } from 'framer-motion';
import { siteConfig } from '../../config/site.js';

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center bg-neutral-50">
      <motion.h1 
        className="text-5xl font-bold text-primary mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Elevamos tus eventos al siguiente nivel
      </motion.h1>
      <motion.p
        className="text-xl text-gray-700 mb-6 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        Servicios profesionales de técnicos de sonido, streaming y producción de eventos en vivo.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="flex gap-4"
      >
        <a href="#contacto" className="px-6 py-3 bg-primary text-white rounded hover:bg-secondary transition">Contratar Ahora</a>
        <a href="#servicios" className="px-6 py-3 border border-primary rounded hover:bg-primary hover:text-white transition">Ver Servicios</a>
      </motion.div>
    </section>
  );
}