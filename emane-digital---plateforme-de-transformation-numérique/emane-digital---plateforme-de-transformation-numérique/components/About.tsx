import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../LanguageProvider';
import { translations } from '../translations';

export const About: React.FC = () => {
    const { language } = useLanguage();
    const t = translations[language].about;
    const navigate = useNavigate();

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
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {t.title}
                    </h1>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"></div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-16">
                    {/* Mission */}
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all">
                        <div className="w-16 h-16 bg-purple-600/20 rounded-full flex items-center justify-center mb-6">
                            <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-purple-400 mb-4">
                            {t.mission.title}
                        </h2>
                        <p className="text-gray-300 leading-relaxed">
                            {t.mission.content}
                        </p>
                    </div>

                    {/* Vision */}
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all">
                        <div className="w-16 h-16 bg-pink-600/20 rounded-full flex items-center justify-center mb-6">
                            <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold text-pink-400 mb-4">
                            {t.vision.title}
                        </h2>
                        <p className="text-gray-300 leading-relaxed">
                            {t.vision.content}
                        </p>
                    </div>
                </div>

                {/* Values */}
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-purple-500/20 mb-16">
                    <h2 className="text-3xl font-bold text-white mb-8 text-center">
                        {t.values.title}
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {t.values.items.map((value, index) => (
                            <div key={index} className="flex items-start space-x-4">
                                <div className="flex-shrink-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                                    {index + 1}
                                </div>
                                <p className="text-gray-300 leading-relaxed flex-1">{value}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Team */}
                <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl p-8 md:p-12 border border-purple-500/30">
                    <h2 className="text-3xl font-bold text-white mb-6">
                        {t.team.title}
                    </h2>
                    <p className="text-gray-300 leading-relaxed mb-8">
                        {t.team.content}
                    </p>

                    <div className="grid md:grid-cols-3 gap-6 text-center">
                        <div className="bg-gray-800/50 p-6 rounded-lg">
                            <div className="text-4xl font-bold text-purple-400 mb-2">5+</div>
                            <p className="text-gray-300">{language === 'fr' ? 'Années d\'expérience' : 'Years of Experience'}</p>
                        </div>
                        <div className="bg-gray-800/50 p-6 rounded-lg">
                            <div className="text-4xl font-bold text-pink-400 mb-2">50+</div>
                            <p className="text-gray-300">{language === 'fr' ? 'Projets réalisés' : 'Projects Completed'}</p>
                        </div>
                        <div className="bg-gray-800/50 p-6 rounded-lg">
                            <div className="text-4xl font-bold text-purple-400 mb-2">100%</div>
                            <p className="text-gray-300">{language === 'fr' ? 'Clients satisfaits' : 'Satisfied Clients'}</p>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <a
                            href="#contact"
                            onClick={handleContactClick}
                            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105 cursor-pointer"
                        >
                            {language === 'fr' ? 'Travaillons Ensemble' : 'Work With Us'}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
