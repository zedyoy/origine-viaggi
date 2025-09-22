import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'motion/react';
import { CtaButton } from './CtaButton';

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  
  const testimonials = [
    {
      name: "Marco S.",
      rating: 5,
      text: "Non è stato solo un viaggio, è stata un'esperienza di vita. Dario ha creato un gruppo fantastico e ogni giorno era una scoperta nuova. Tornerò sicuramente!"
    },
    {
      name: "Elena R.",
      rating: 5,
      text: "L'organizzazione perfetta unita alla spontaneità dell'avventura. Ho scoperto luoghi che non avrei mai trovato da sola e fatto amicizie che durano ancora oggi."
    },
    {
      name: "Francesco M.",
      rating: 5,
      text: "Dario riesce a trovare l'equilibrio perfetto tra programma e libertà. Ogni momento è stato autentico e significativo. Un'esperienza che consiglio a tutti."
    },
    {
      name: "Giulia T.",
      rating: 5,
      text: "La passione di Dario per i viaggi è contagiosa. Mi ha fatto innamorare di luoghi che non avevo mai considerato. Il gruppo era come una famiglia."
    },
    {
      name: "Andrea L.",
      rating: 5,
      text: "Organizzazione impeccabile, destinazioni straordinarie e un gruppo di persone meravigliose. È stato molto più di quello che mi aspettavo. Grazie Dario!"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  // Varianti per le animazioni
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.2,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const carouselVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        delay: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  const ctaVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <motion.section 
      ref={sectionRef}
      id="testimonianze" 
      className="py-12 lg:py-20 bg-background"
      variants={sectionVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <motion.div 
          className="text-center mb-8 lg:mb-16"
          variants={titleVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3 lg:mb-4">
            Chi ha viaggiato con me dice...
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground">
            Le parole di chi ha vissuto queste esperienze in prima persona
          </p>
        </motion.div>

        {/* Mobile-First Carousel Container */}
        <motion.div 
          className="relative max-w-4xl mx-auto"
          variants={carouselVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Mobile-First Navigation Arrows */}
          <motion.button
            onClick={prevTestimonial}
            className="absolute left-2 lg:left-0 top-1/2 -translate-y-1/2 z-10 bg-card hover:bg-muted border border-border rounded-full p-2 lg:p-3 shadow-lg transition-all duration-200 hover:shadow-xl lg:-translate-x-6"
            aria-label="Recensione precedente"
            whileHover={{ scale: 1.05, x: -5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            style={{ minHeight: '44px', minWidth: '44px' }}
          >
            <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-muted-foreground" />
          </motion.button>
          
          <motion.button
            onClick={nextTestimonial}
            className="absolute right-2 lg:right-0 top-1/2 -translate-y-1/2 z-10 bg-card hover:bg-muted border border-border rounded-full p-2 lg:p-3 shadow-lg transition-all duration-200 hover:shadow-xl lg:translate-x-6"
            aria-label="Recensione successiva"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            style={{ minHeight: '44px', minWidth: '44px' }}
          >
            <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-muted-foreground" />
          </motion.button>

          {/* Mobile-First Testimonianza corrente */}
          <motion.div 
            className="bg-muted p-6 lg:p-8 xl:p-12 rounded-2xl border border-border shadow-lg mx-6 lg:mx-8"
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -5, shadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
          >
            {/* Mobile-First Stelle */}
            <div className="flex justify-center gap-1 mb-4 lg:mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    delay: i * 0.1 + 0.2, 
                    duration: 0.3,
                    type: "spring",
                    stiffness: 300
                  }}
                >
                  <Star className="w-5 h-5 lg:w-6 lg:h-6 fill-primary text-primary" />
                </motion.div>
              ))}
            </div>
            
            {/* Mobile-First Testo recensione */}
            <motion.blockquote 
              className="text-muted-foreground text-base lg:text-lg xl:text-xl leading-relaxed text-center mb-6 lg:mb-8 italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              "{testimonials[currentIndex].text}"
            </motion.blockquote>
            
            {/* Mobile-First Nome */}
            <motion.p 
              className="font-semibold text-foreground text-center text-base lg:text-lg"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              — {testimonials[currentIndex].name}
            </motion.p>
          </motion.div>

          {/* Mobile-First Indicatori puntini */}
          <motion.div 
            className="flex justify-center gap-2 mt-6 lg:mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
          >
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentIndex 
                    ? 'bg-primary scale-110' 
                    : 'bg-border hover:bg-muted-foreground'
                }`}
                aria-label={`Vai alla recensione ${index + 1}`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                style={{ minHeight: '44px', minWidth: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              />
            ))}
          </motion.div>
        </motion.div>

        {/* Mobile-First CTA Button */}
        <motion.div 
          className="text-center mt-8 lg:mt-12"
          variants={ctaVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <CtaButton text="Crea i tuoi ricordi indimenticabili" size="lg" />
        </motion.div>
      </div>
    </motion.section>
  );
}