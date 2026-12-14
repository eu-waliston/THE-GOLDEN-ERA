import { motion } from 'framer-motion';
import FanHero from './FanHero';
export default function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100vh-64px)] items-center overflow-hidden bg-gradient-to-b from-verde to-carvao text-center">
      <div className="wrap flex flex-col items-center">
        <FanHero />
        <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1.2 }}
          className="my-5 font-disp text-5xl leading-[.95] tracking-[.04em] sm:text-8xl">
          <em className="mb-2 block text-[.42em] not-italic tracking-[.5em] text-champagne">EST. 1930</em>The Golden Era
        </motion.h1>
        <p className="max-w-[44ch] font-body text-xl italic text-champagne">Um site de hoje com a elegância dos anos 1930 e 1940: geometria, ouro e tipografia com personalidade.</p>
        <a href="#about" className="btn mt-7">ENTRAR</a>
      </div>
    </section>
  );
}
