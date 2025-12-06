import React from 'react';
import { useLanguage } from '../LanguageProvider';
import { translations } from '../translations';

export const CookiePolicy: React.FC = () => {
    const { language } = useLanguage();
    const t = translations[language].cookiePolicy;

    return (
        <div className="min-h-screen bg-gray-900 pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-purple-500/20">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {t.title}
                    </h1>
                    <p className="text-gray-400 mb-8">{t.lastUpdated}</p>

                    <div className="space-y-8">
                        {/* Introduction */}
                        <section>
                            <h2 className="text-2xl font-bold text-purple-400 mb-4">
                                {t.sections.intro.title}
                            </h2>
                            <p className="text-gray-300 leading-relaxed">
                                {t.sections.intro.content}
                            </p>
                        </section>

                        {/* Types */}
                        <section>
                            <h2 className="text-2xl font-bold text-purple-400 mb-4">
                                {t.sections.types.title}
                            </h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                {t.sections.types.content}
                            </p>

                            <div className="space-y-4">
                                <div className="bg-gray-700/30 p-4 rounded-lg">
                                    <h3 className="text-lg font-semibold text-white mb-2">
                                        {language === 'fr' ? 'Cookies Essentiels' : 'Essential Cookies'}
                                    </h3>
                                    <p className="text-gray-300 text-sm">
                                        {language === 'fr'
                                            ? 'Nécessaires au fonctionnement du site. Ils ne peuvent pas être désactivés.'
                                            : 'Necessary for the site to function. They cannot be disabled.'}
                                    </p>
                                </div>

                                <div className="bg-gray-700/30 p-4 rounded-lg">
                                    <h3 className="text-lg font-semibold text-white mb-2">
                                        {language === 'fr' ? 'Cookies Analytiques' : 'Analytical Cookies'}
                                    </h3>
                                    <p className="text-gray-300 text-sm">
                                        {language === 'fr'
                                            ? 'Nous aident à comprendre comment les visiteurs utilisent notre site.'
                                            : 'Help us understand how visitors use our site.'}
                                    </p>
                                </div>

                                <div className="bg-gray-700/30 p-4 rounded-lg">
                                    <h3 className="text-lg font-semibold text-white mb-2">
                                        {language === 'fr' ? 'Cookies Publicitaires' : 'Advertising Cookies'}
                                    </h3>
                                    <p className="text-gray-300 text-sm">
                                        {language === 'fr'
                                            ? 'Utilisés pour afficher des annonces pertinentes via Google AdSense.'
                                            : 'Used to display relevant ads via Google AdSense.'}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Management */}
                        <section className="bg-purple-900/20 p-6 rounded-lg border border-purple-500/30">
                            <h2 className="text-2xl font-bold text-purple-400 mb-4">
                                {t.sections.management.title}
                            </h2>
                            <p className="text-gray-300 leading-relaxed">
                                {t.sections.management.content}
                            </p>
                        </section>

                        {/* Contact */}
                        <section className="border-t border-gray-700 pt-6">
                            <h3 className="text-xl font-bold text-white mb-4">
                                {language === 'fr' ? 'Questions ?' : 'Questions?'}
                            </h3>
                            <p className="text-gray-300 mb-4">
                                {language === 'fr'
                                    ? 'Pour toute question concernant notre utilisation des cookies, contactez-nous :'
                                    : 'For any questions regarding our use of cookies, contact us:'}
                            </p>
                            <div className="space-y-2 text-gray-300">
                                <p><strong>Email:</strong> emanedigital@gmail.com</p>
                                <p><strong>{language === 'fr' ? 'Téléphone' : 'Phone'}:</strong> +221 76 243 87 52</p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CookiePolicy;
