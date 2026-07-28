'use client';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useState, useEffect } from 'react';

export default function Home() {
  const { t } = useLanguage();

  // --- Carousel Logic ---
  const [currentIndex, setCurrentIndex] = useState(0);

  // For local images in the /public folder, you can use:
  // const images = ['/images/hospital.jpg', '/images/staff.jpg', '/images/clinic.jpg'];

  const images = [
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2064&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(timer);
  }, []);

  // --- Testimonial Carousel ---
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const testimonials = [
    { name: 'Grace M.', location: 'Rwamagana', quoteKey: 'testimonial1' },
    { name: 'Jean P.', location: 'Kigali', quoteKey: 'testimonial2' },
    { name: 'Amina K.', location: 'Huye', quoteKey: 'testimonial3' },
  ];

  // Auto-slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  // --- Hero Carousel Logic ---
  const [heroIndex, setHeroIndex] = useState(0);
  // For local images in the /public folder, you can use:
  // const heroSlides = [
  //   { image: '/images/hero-consultation.jpg' },
  //   { image: '/images/hero-tech.jpg' },
  //   { image: '/images/hero-building.jpg' },
  // ];
  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop', // Doctor & Patient
    },
    {
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070&auto=format&fit=crop', // Medical Technology
    },
    {
      image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop', // Modern Hospital
    },
  ];

  // Auto-play slides every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col">

      {/* 1. HERO SECTION - Cinematic Background Carousel */}
      <section className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden bg-blue-600 dark:bg-blue-900">
        
        {/* --- Background Slides --- */}
        {heroSlides.map((slide, idx) => {
          const isActive = idx === heroIndex;
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out bg-cover bg-center`}
              style={{
                backgroundImage: `url(${slide.image})`,
                opacity: isActive ? 1 : 0,
                transform: `scale(${isActive ? 1 : 1.1})`, // Subtle zoom-out for inactive slides
                filter: isActive ? 'blur(0)' : 'blur(2px)', // Adds depth
                zIndex: isActive ? 20 : 10,
              }}
            >
              {/* Dark Overlay (readable text) */}
              <div className="absolute inset-0 bg-black/30 dark:bg-black/50 transition-colors"></div>
            </div>
          );
        })}

        {/* --- Content (static, centered) --- */}
        <div className="relative z-30 max-w-4xl mx-auto px-4 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white drop-shadow-md animate-fade-up">
            {t('hero_title')}
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto text-white drop-shadow-md animate-fade-up delay-1">
            {t('hero_sub')}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4 animate-fade-up delay-2">
            <Link 
              href="/register" 
              className="bg-white text-blue-700 dark:text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 dark:hover:bg-gray-200 transition-all shadow-lg hover:shadow-xl animate-pulse-glow"
            >
              {t('hero_start')}
            </Link>
            <Link 
              href="#services" 
              className="border-2 border-white/80 px-8 py-3 rounded-full font-semibold text-white hover:bg-white/10 dark:hover:bg-white/5 backdrop-blur-sm transition-all"
            >
              {t('hero_learn')}
            </Link>
          </div>
        </div>

        {/* --- Navigation Arrows --- */}
        <button
          onClick={() => setHeroIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm p-2 rounded-full hover:bg-white/40 dark:hover:bg-gray-700/60 text-white transition-all z-40"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => setHeroIndex((prev) => (prev + 1) % heroSlides.length)}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 dark:bg-gray-800/40 backdrop-blur-sm p-2 rounded-full hover:bg-white/40 dark:hover:bg-gray-700/60 text-white transition-all z-40"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* --- Dots Indicator --- */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-40">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroIndex(idx)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                idx === heroIndex
                  ? 'bg-white dark:bg-blue-400'
                  : 'bg-white/40 dark:bg-gray-500/40 hover:bg-white/70 dark:hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </section>

      {/* 2. SERVICES SECTION */}
      <section id="services" className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{t('services_title')}</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-2">{t('services_sub')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'virtual_consult', desc: 'virtual_desc', icon: '📹' },
            { title: 'smart_scheduling', desc: 'smart_desc', icon: '📅' },
            { title: 'chronic_care', desc: 'chronic_desc', icon: '❤️' },
          ].map((service, idx) => (
            <div key={idx} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition border border-gray-100 dark:border-gray-700">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2 dark:text-white">{t(service.title)}</h3>
              <p className="text-gray-600 dark:text-gray-400">{t(service.desc)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="py-16 px-4 bg-blue-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('about_title')}</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              {t('about_desc1')}
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
              {t('about_desc2')}
            </p>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>✅ {t('about_stats1')}</li>
              <li>✅ {t('about_stats2')}</li>
              <li>✅ {t('about_stats3')}</li>
            </ul>
          </div>
          
          {/* Image Carousel Container */}
          <div className="md:w-1/2 h-64 w-full rounded-xl overflow-hidden shadow-lg relative bg-blue-500 dark:bg-blue-800">
            {/* Replace these URLs with your own images in the /public folder */}
            {[
              'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop', // Modern hospital
              'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2064&auto=format&fit=crop', // Doctor consulting
              'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=2000&auto=format&fit=crop', // Clinic building
            ].map((src, index) => (
              <img
                key={src}
                src={src}
                alt="Kamutwa Health facility and staff"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                  index === currentIndex ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. PARTNERS SECTION - Animated Logos */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h3 className="text-center text-lg font-semibold text-gray-500 dark:text-gray-400 mb-10">
          {t('partners_title')}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { 
              name: 'Rwanda MoH', 
              icon: '🏥', 
              color: 'bg-red-100 dark:bg-red-900/30' 
            },
            { 
              name: 'WHO', 
              icon: '🌍', 
              color: 'bg-blue-100 dark:bg-blue-900/30' 
            },
            { 
              name: 'Partners In Health', 
              icon: '🤝', 
              color: 'bg-green-100 dark:bg-green-900/30' 
            },
            { 
              name: 'USAID', 
              icon: '🇺🇸', 
              color: 'bg-indigo-100 dark:bg-indigo-900/30' 
            },
          ].map((partner, idx) => (
            <div
              key={idx}
              className={`partner-card relative group rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 flex flex-col items-center justify-center h-24 transition-all duration-300 animate-fade-up delay-${idx+1}`}
            >
              {/* Optional: replace the icon with an actual <img> logo */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${partner.color} mb-2`}>
                {partner.icon}
              </div>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {partner.name}
              </span>
              {/* Decorative gradient border on hover */}
              <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-blue-500 dark:group-hover:border-blue-400 transition-colors pointer-events-none" />
            </div>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION - Elegant Carousel */}
      <section id="testimonials" className="py-16 px-4 bg-blue-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            {t('testimonials_title')}
          </h2>

          {/* Carousel Container */}
          <div className="relative overflow-hidden px-4 md:px-12">
            {/* Cards Wrapper */}
            <div className="flex justify-center items-center h-64 md:h-72">
              {testimonials.map((testimonial, idx) => {
                // Calculate position relative to currentIndex
                const offset = idx - currentIndex;
                const isActive = offset === 0;
                const isAdjacent = Math.abs(offset) === 1;
                const isVisible = Math.abs(offset) <= 1;

                return (
                  <div
                    key={idx}
                    className={`
                      absolute transition-all duration-700 ease-in-out
                      ${isVisible ? 'opacity-100' : 'opacity-0'}
                      ${isActive ? 'scale-100 z-20' : isAdjacent ? 'scale-90 z-10' : 'scale-75 z-0'}
                      ${isActive ? 'shadow-xl' : 'shadow-md'}
                      bg-white dark:bg-gray-800
                      rounded-xl border border-gray-200 dark:border-gray-700
                      p-6 w-64 md:w-80
                    `}
                    style={{
                      transform: `translateX(${offset * 110}%) scale(${isActive ? 1 : isAdjacent ? 0.9 : 0.75})`,
                      filter: isActive ? 'blur(0)' : 'blur(1px)',
                    }}
                  >
                    <p className="text-gray-600 dark:text-gray-300 italic mb-4">
                      "{t(testimonial.quoteKey)}"
                    </p>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-200 dark:bg-blue-700 rounded-full flex items-center justify-center text-blue-800 dark:text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold dark:text-white">{testimonial.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500 transition-colors z-30"
              aria-label="Previous testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-blue-500 hover:text-white dark:hover:bg-blue-500 transition-colors z-30"
              aria-label="Next testimonial"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  idx === currentIndex
                    ? 'bg-blue-600 dark:bg-blue-400'
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION / CONTACT */}
      <section id="contact" className="py-16 px-4 bg-blue-50 dark:bg-gray-800 text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('cta_title')}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8">{t('cta_desc')}</p>
        <Link href="/register" className="bg-blue-600 text-white px-10 py-4 rounded-full font-semibold hover:bg-blue-700 transition text-lg shadow-lg">
          {t('cta_btn')}
        </Link>
      </section>
    </div>
  );
}