import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../LanguageProvider';
import { translations } from '../translations';

export const FAQ: React.FC = () => {
    const { language } = useLanguage();
    const t = translations[language].faq;
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const navigate = useNavigate();

    const toggleQuestion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        navigate('/');
        setTimeout(() => {
            const element = document.querySelector('#contact');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    return (
        <div className="min-h-screen bg-gray-900 pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {t.title}
                    </h1>
                    <p className="text-xl text-gray-400">
                        {t.subtitle}
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="space-y-4">
                    {t.items.map((item, index) => (
                        <div
                            key={index}
                            className="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-purple-500/20 overflow-hidden transition-all"
                        >
                            <button
                                onClick={() => toggleQuestion(index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-800/70 transition-colors"
                            >
                                <span className="text-lg font-semibold text-white pr-8">
                                    {item.question}
                                </span>
                                <svg
                                    className={`w-6 h-6 text-purple-400 flex-shrink-0 transition-transform ${openIndex === index ? 'transform rotate-180' : ''
                                        }`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-96' : 'max-h-0'
                                    }`}
                            >
                                <div className="px-6 pb-5 text-gray-300 leading-relaxed">
                                    {item.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Contact CTA */}
                <div className="mt-16 text-center bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl p-8 border border-purple-500/30">
                    <h2 className="text-2xl font-bold text-white mb-4">
                        {language === 'fr'
                            ? 'Vous ne trouvez pas la réponse à votre question ?'
                            : 'Can\'t find the answer to your question?'}
                    </h2>
                    <p className="text-gray-300 mb-6">
                        {language === 'fr'
                            ? 'Notre équipe est là pour vous aider. Contactez-nous et nous vous répondrons dans les plus brefs délais.'
                            : 'Our team is here to help. Contact us and we\'ll get back to you as soon as possible.'}
                    </p>
                    <a
                        href="#contact"
                        onClick={handleContactClick}
                        className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 cursor-pointer"
                    >
                        {language === 'fr' ? 'Nous Contacter' : 'Contact Us'}
                    </a>
                </div>
            </div>
        </div>
    );
};

export default FAQ;
