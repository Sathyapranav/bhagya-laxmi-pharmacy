import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const { t } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef(null);

  const reviews = [
    { key: 'review1', author: 'review1Author', role: 'review1Role' },
    { key: 'review2', author: 'review2Author', role: 'review2Role' },
    { key: 'review3', author: 'review3Author', role: 'review3Role' },
    { key: 'review4', author: 'review4Author', role: 'review4Role' }
  ];

  const slidesCount = reviews.length;

  const nextSlide = () => {
    setDirection(1);
    setActiveIndex(prev => (prev + 1) % slidesCount);
  };

  const prevSlide = () => {
    setDirection(-1);
    setActiveIndex(prev => (prev - 1 + slidesCount) % slidesCount);
  };

  const setSlide = (idx) => {
    setDirection(idx > activeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  // Reset auto-play interval on click
  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(nextSlide, 6000);
    return () => clearInterval(timerRef.current);
  }, [activeIndex]);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
    })
  };

  return (
    <section className="py-20 bg-slate-50 dark:bg-[#111827] overflow-hidden relative">
      <div className="max-w-[1440px] mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-[720px] mx-auto mb-16">
          <span className="inline-block px-3 py-1 bg-brand-green-50 dark:bg-brand-green-950/30 text-brand-green-700 dark:text-brand-green-400 text-xs font-bold uppercase tracking-wider rounded-full mb-4">
            {t('testimonials.badge')}
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            {t('testimonials.title')}
          </h2>
          <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            {t('testimonials.subtitle')}
          </p>
        </div>

        {/* Carousel Slider Panel */}
        <div className="relative max-w-[850px] mx-auto px-10 md:px-14">
          
          <div className="relative h-[280px] md:h-[220px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute w-full bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 rounded-3xl p-8 md:p-12 shadow-md flex flex-col items-center text-center select-none"
              >
                {/* Quote Icon decorative */}
                <Quote className="w-10 h-10 text-brand-green-500/20 mb-4 rotate-180" />

                {/* Stars */}
                <div className="flex gap-0.5 text-amber-500 mb-4">
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                  <Star className="w-4 h-4 fill-amber-500" />
                </div>

                {/* Review Text */}
                <p className="text-lg md:text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed mb-6 max-w-[620px]">
                  "{t(`testimonials.${reviews[activeIndex].key}`)}"
                </p>

                {/* Author Name */}
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white leading-none">
                  {t(`testimonials.${reviews[activeIndex].author}`)}
                </h4>
                
                {/* Author Role */}
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1.5">
                  {t(`testimonials.${reviews[activeIndex].role}`)}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Chevron Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-slate-850 hover:bg-brand-green-600 dark:hover:bg-brand-green-500 hover:text-white text-slate-600 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/50 rounded-full flex items-center justify-center shadow-md active:scale-95 transition-all z-20 cursor-pointer"
            aria-label="Previous Testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-slate-850 hover:bg-brand-green-600 dark:hover:bg-brand-green-500 hover:text-white text-slate-600 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/50 rounded-full flex items-center justify-center shadow-md active:scale-95 transition-all z-20 cursor-pointer"
            aria-label="Next Testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Navigation dots */}
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === idx ? 'bg-brand-green-600 dark:bg-brand-green-500 w-6' : 'bg-slate-200 dark:bg-slate-700 w-2.5'}`}
                aria-label={`Go to slide ${idx + 1}`}
              ></button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
