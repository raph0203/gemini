
import React from 'react';
import { useLanguage } from '../LanguageProvider';

const visualItems = [
  'image1.png',
  'image2.png',
  'image3.png',
  'image4.png',
  'image5.png',
  'image6.png',
  'image7.png',
  'image8.png',
];

const Visuals: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="visuals" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold">{t.visuals.heading}</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">{t.visuals.subheading}</p>
          <div className="mt-4 h-1 w-20 bg-cyan-500 mx-auto"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {visualItems.map((src, index) => (
            <div key={index} className="group overflow-hidden rounded-lg">
              <img 
                src={src} 
                alt={`${t.visuals.altPrefix} ${index + 1}`} 
                className="w-full h-full object-cover aspect-square transform transition-transform duration-500 group-hover:scale-110" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Visuals;
