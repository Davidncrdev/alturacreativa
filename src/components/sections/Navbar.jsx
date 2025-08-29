import { motion } from 'framer-motion';
import { siteConfig } from '../../config/site.js';

export default function Navbar() {
  return (
    <motion.nav
      className="fixed w-full bg-white shadow-md z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold text-primary">{siteConfig.name}</div>
        <ul className="hidden md:flex gap-6">
          <li><a href="#servicios" className="hover:text-secondary transition">Servicios</a></li>
          <li><a href="#testimonios" className="hover:text-secondary transition">Testimonios</a></li>
          <li><a href="#precios" className="hover:text-secondary transition">Precios</a></li>
          <li><a href="#contacto" className="hover:text-secondary transition">Contacto</a></li>
        </ul>
        <button className="md:hidden px-3 py-2 border rounded text-primary border-primary">☰</button>
      </div>
    </motion.nav>
  );
}