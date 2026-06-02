import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Portada } from '../slides/Portada';
import { Modulo1 } from '../slides/Modulo1';
import { ModeloNegocio } from '../slides/ModeloNegocio';
import { Modulo2 } from '../slides/Modulo2';
import { Modulo3 } from '../slides/Modulo3';
import { Modulo4 } from '../slides/Modulo4';
import { Modulo6 } from '../slides/Modulo6';
import { Modulo7 } from '../slides/Modulo7';
import { AnalisisEtico } from '../slides/AnalisisEtico';
import { LegislacionIA } from '../slides/LegislacionIA';
import { ValorSocial } from '../slides/ValorSocial';
import { Conclusiones } from '../slides/Conclusiones';

const slides = [
  { component: Portada },
  { component: Modulo1 },
  { component: ModeloNegocio },
  { component: Modulo2 },
  { component: Modulo3 },
  { component: Modulo4 },
  { component: Modulo6 },
  { component: Modulo7 },
  { component: AnalisisEtico },
  { component: LegislacionIA },
  { component: ValorSocial },
  { component: Conclusiones },
];

export function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(currentSlide - 1);
    }
  };

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-slate-950 via-sky-950 to-slate-900 overflow-hidden relative">
      <div className="h-full relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 80 : -80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -80 : 80 }}
            transition={{ duration: 0.28 }}
            className="w-full h-full"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute left-4 right-4 bottom-4 flex items-center justify-between pointer-events-none">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          aria-label="Diapositiva anterior"
          className="pointer-events-auto size-11 rounded-full bg-slate-950/45 border border-white/15 text-white grid place-items-center backdrop-blur-sm hover:bg-slate-800/80 disabled:opacity-0 disabled:pointer-events-none transition"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          aria-label="Diapositiva siguiente"
          className="pointer-events-auto size-11 rounded-full bg-sky-500/85 border border-sky-300/30 text-white grid place-items-center backdrop-blur-sm hover:bg-sky-500 disabled:opacity-0 disabled:pointer-events-none transition"
        >
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
