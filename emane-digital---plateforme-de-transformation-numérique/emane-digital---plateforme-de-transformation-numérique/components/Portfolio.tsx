
import React from 'react';
import type { PortfolioItem } from '../types';
import { useLanguage } from '../LanguageProvider';

const PortfolioCard: React.FC<PortfolioItem> = ({ imageUrl, title, category, description }) => (
  <div className="group relative overflow-hidden rounded-lg shadow-lg bg-gray-800">
    <img src={imageUrl} alt={title} className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110" />
    <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-70 transition-all duration-300"></div>
    <div className="absolute inset-0 p-6 flex flex-col justify-end">
      <span className="text-sm font-semibold text-cyan-400">{category}</span>
      <h3 className="text-xl font-bold text-white mt-1">{title}</h3>
      <p className="text-gray-300 mt-2 max-h-0 opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-500 ease-in-out">
        {description}
      </p>
    </div>
  </div>
);


const Portfolio: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="portfolio" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold">{t.portfolio.heading}</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">{t.portfolio.subheading}</p>
          <div className="mt-4 h-1 w-20 bg-cyan-500 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.portfolio.items.map((item) => (
            <PortfolioCard key={item.key} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
