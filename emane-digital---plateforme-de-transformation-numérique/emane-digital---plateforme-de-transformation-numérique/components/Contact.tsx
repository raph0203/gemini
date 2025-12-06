
import React, { useState } from 'react';
import { useLanguage } from '../LanguageProvider';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t, language } = useLanguage();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: '015e65d5-6065-40b7-8a7e-7ced11202705',
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
          from_name: 'Emane Digital Website',
          replyto: formData.email,
        })
      });

      const result = await response.json();

      if (result.success) {
        setStatus(t.contact.statusSuccess);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus(language === 'fr'
          ? 'Une erreur est survenue. Veuillez réessayer.'
          : 'An error occurred. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus(language === 'fr'
        ? 'Une erreur est survenue. Veuillez réessayer.'
        : 'An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus(''), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold">{t.contact.heading}</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">{t.contact.subheading}</p>
          <div className="mt-4 h-1 w-20 bg-cyan-500 mx-auto"></div>
        </div>
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" name="name" placeholder={t.contact.placeholders.name} value={formData.name} onChange={handleChange} required className="w-full bg-gray-700 border border-gray-600 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
              <input type="email" name="email" placeholder={t.contact.placeholders.email} value={formData.email} onChange={handleChange} required className="w-full bg-gray-700 border border-gray-600 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
            <div>
              <input type="text" name="subject" placeholder={t.contact.placeholders.subject} value={formData.subject} onChange={handleChange} required className="w-full bg-gray-700 border border-gray-600 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
            <div>
              <textarea name="message" placeholder={t.contact.placeholders.message} value={formData.message} onChange={handleChange} rows={5} required className="w-full bg-gray-700 border border-gray-600 rounded-md py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500"></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`bg-purple-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform shadow-lg ${isSubmitting
                  ? 'opacity-50 cursor-not-allowed'
                  : 'hover:bg-purple-700 hover:scale-105 shadow-purple-500/30'
                  }`}
              >
                {isSubmitting
                  ? (language === 'fr' ? 'Envoi en cours...' : 'Sending...')
                  : t.contact.submit
                }
              </button>
            </div>
          </form>
          {status && (
            <div className={`text-center mt-6 p-4 rounded-lg ${status.includes('erreur') || status.includes('error')
              ? 'bg-red-900/20 border border-red-500/30 text-red-400'
              : 'bg-green-900/20 border border-green-500/30 text-green-400'
              }`}>
              <p className="font-medium">{status}</p>
            </div>
          )}
        </div>

        {/* Contact Info & Map Section */}
        <div className="mt-16 grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <h3 className="text-2xl font-bold text-white mb-6">
              {language === 'fr' ? 'Nos Coordonnées' : 'Contact Information'}
            </h3>

            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {language === 'fr' ? 'Adresse' : 'Address'}
                  </h4>
                  <p className="text-gray-300">Sicap Liberté 6</p>
                  <p className="text-gray-300">Dakar, Sénégal</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Email</h4>
                  <a href="mailto:emanedigital@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">
                    emanedigital@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {language === 'fr' ? 'Téléphone' : 'Phone'}
                  </h4>
                  <a href="tel:+221762438752" className="text-purple-400 hover:text-purple-300 transition-colors">
                    +221 76 243 87 52
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-purple-600/20 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">
                    {language === 'fr' ? 'Horaires' : 'Hours'}
                  </h4>
                  <p className="text-gray-300">
                    {language === 'fr' ? 'Lun - Ven : 9h00 - 18h00' : 'Mon - Fri: 9:00 AM - 6:00 PM'}
                  </p>
                  <p className="text-gray-300">
                    {language === 'fr' ? 'Sam : 9h00 - 13h00' : 'Sat: 9:00 AM - 1:00 PM'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-purple-500/20 h-[450px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d965.4!2d-17.462833!3d14.726389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUEdHUCtGVzYgVGVycmFpbiBBU0MgTGliZXJ0w6kgNiwgRGFrYXI!5e0!3m2!1sfr!2ssn!4v1733429098000!5m2!1sfr!2ssn&z=17&q=PGGP%2BFW6+Terrain+ASC+Libert%C3%A9+6%2C+Dakar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={language === 'fr' ? 'Localisation Emane Digital' : 'Emane Digital Location'}
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
