import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck, Zap, Headphones } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const HeroSlider = () => {
  const { heroSlides } = useSettings();
  const [current, setCurrent] = useState(0);
  const enabledSlides = heroSlides.filter(s => s.isEnabled);

  useEffect(() => {
    if (enabledSlides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % enabledSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [enabledSlides.length]);

  if (enabledSlides.length === 0) {
    return (
      <div className="relative h-[500px] md:h-[650px] overflow-hidden bg-blue-900 flex items-center justify-center text-center px-4">
        <div className="max-w-2xl text-white space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            Official Software Licenses
          </h1>
          <p className="text-lg md:text-xl text-blue-100/90 leading-relaxed">
            Premium genuine software keys with instant delivery and expert support.
          </p>
          <div className="pt-4">
            <a
              href="/products"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-xl"
            >
              Explore Products
            </a>
          </div>
        </div>
      </div>
    );
  }

  const next = () => setCurrent((prev) => (prev + 1) % enabledSlides.length);
  const prev = () => setCurrent((prev) => (prev - 1 + enabledSlides.length) % enabledSlides.length);

  return (
    <div className="relative h-[500px] md:h-[650px] overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={enabledSlides[current].id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${enabledSlides[current].imageUrl})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-transparent" />
          </div>
          
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="max-w-2xl text-white space-y-6"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                {enabledSlides[current].title}
              </h1>
              <p className="text-lg md:text-xl text-blue-100/90 leading-relaxed">
                {enabledSlides[current].subtitle}
              </p>
              <div className="pt-4">
                <a
                  href="/products"
                  className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                >
                  {enabledSlides[current].buttonText}
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {enabledSlides.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all backdrop-blur-sm"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all backdrop-blur-sm"
          >
            <ChevronRight size={24} />
          </button>
          
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
            {enabledSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  i === current ? "w-8 bg-blue-500" : "w-2 bg-white/30"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default HeroSlider;
