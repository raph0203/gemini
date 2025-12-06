
import React from 'react';
import { useLanguage } from '../LanguageProvider';

const Hero: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://picsum.photos/1920/1080?grayscale&blur=2')" }}></div>
      <div className="absolute inset-0 bg-gray-900 bg-opacity-70"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-gray-900 via-transparent to-gray-900"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4">
          <span className="block">{t.hero.line1}</span>
          <span className="block text-cyan-400">{t.hero.line2}</span>
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-lg md:text-xl text-gray-300">
          {t.hero.subtitle}
        </p>
        <div className="mt-8">
          <a href="#services" className="bg-cyan-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-cyan-600 transition-all duration-300 transform hover:scale-110 shadow-lg shadow-cyan-500/30">
            {t.hero.primaryCta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
