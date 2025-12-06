import React from 'react';
import { useLanguage } from '../LanguageProvider';
import { translations } from '../translations';

export const TermsOfService: React.FC = () => {
    const { language } = useLanguage();
    const t = translations[language].terms;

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

                        {/* Services */}
                        <section>
                            <h2 className="text-2xl font-bold text-purple-400 mb-4">
                                {t.sections.services.title}
                            </h2>
                            <p className="text-gray-300 leading-relaxed">
                                {t.sections.services.content}
                            </p>
                        </section>

                        {/* Intellectual Property */}
                        <section>
                            <h2 className="text-2xl font-bold text-purple-400 mb-4">
                                {t.sections.intellectual.title}
                            </h2>
                            <p className="text-gray-300 leading-relaxed">
                                {t.sections.intellectual.content}
                            </p>
                        </section>

                        {/* Liability */}
                        <section>
                            <h2 className="text-2xl font-bold text-purple-400 mb-4">
                                {t.sections.liability.title}
                            </h2>
                            <p className="text-gray-300 leading-relaxed">
                                {t.sections.liability.content}
                            </p>
                        </section>

                        {/* Modifications */}
                        <section className="bg-purple-900/20 p-6 rounded-lg border border-purple-500/30">
                            <h2 className="text-2xl font-bold text-purple-400 mb-4">
                                {t.sections.modifications.title}
                            </h2>
                            <p className="text-gray-300 leading-relaxed">
                                {t.sections.modifications.content}
                            </p>
                        </section>

                        {/* Company Info */}
                        <section className="border-t border-gray-700 pt-6 mt-8">
                            <h3 className="text-xl font-bold text-white mb-4">
                                {language === 'fr' ? 'Informations Légales' : 'Legal Information'}
                            </h3>
                            <div className="space-y-2 text-gray-300">
                                <p><strong>{language === 'fr' ? 'Entreprise' : 'Company'}:</strong> Emane Digital</p>
                                <p><strong>{language === 'fr' ? 'Adresse' : 'Address'}:</strong> Sicap Liberté, Dakar, Sénégal</p>
                                <p><strong>Email:</strong> emanedigital@gmail.com</p>
                                <p><strong>{language === 'fr' ? 'Téléphone' : 'Phone'}:</strong> +221 76 243 87 52</p>
                                <p><strong>{language === 'fr' ? 'Numéro d\'enregistrement' : 'Registration Number'}:</strong> SN-2024-XXXXXX</p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsOfService;
