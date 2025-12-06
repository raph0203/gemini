import React, { useMemo } from 'react';
import { useLanguage } from '../LanguageProvider';

const sanitizePhone = (phone: string) => phone.replace(/[^\d]/g, '');

// Numéro WhatsApp : +221 76 243 87 52
const WHATSAPP_NUMBER = '+221762438752';

const WhatsAppButton: React.FC = () => {
  const { t } = useLanguage();

  // Utiliser le numéro par défaut (peut être remplacé par une variable d'environnement si nécessaire)
  const sanitizedNumber = useMemo(() => sanitizePhone(WHATSAPP_NUMBER), []);

  const whatsappUrl = `https://wa.me/${sanitizedNumber}?text=${encodeURIComponent(
    t.whatsapp.defaultMessage
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-5 rounded-full shadow-lg shadow-green-500/30 transition-transform duration-300 hover:scale-105"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 32 32"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 3C9.374 3 4 8.375 4 15c0 2.406.696 4.641 1.938 6.531L4 29l7.719-1.938C13.598 28.304 15.844 29 18.25 29 24.876 29 30.25 23.625 30.25 17S24.876 5 18.25 5zm0 2c5.523 0 10 4.478 10 10s-4.477 10-10 10c-2.015 0-3.887-.602-5.469-1.656l-.375-.25-4.344 1.094 1.125-4.25-.25-.375C6.645 17.979 6 16.077 6 15 6 9.478 10.477 5 16 5zm-5.657 4.5a1 1 0 00-.75 1.531c.129.191.473.754.512.812.272.442.558.872.843 1.313.387.602.801 1.16 1.188 1.75.622.961 1.008 1.57 1.281 1.969.422.586.852 1.133 1.375 1.594.793.695 1.57 1.098 2.375 1.406.671.258 1.31.422 1.969.344.719-.086 1.387-.418 1.844-.969.324-.379.707-.937.562-1.5-.078-.309-.309-.558-.594-.719-.383-.222-.777-.43-1.188-.594-.5-.207-.656-.309-.969.094-.191.246-.383.5-.562.75-.09.129-.176.195-.313.188-.129-.004-.48-.176-1-.438-1.078-.477-1.922-1.062-2.781-1.906-.508-.492-.957-1.05-1.344-1.656-.176-.274-.05-.41.094-.563.223-.246.445-.5.656-.75.215-.258.105-.492.031-.687-.086-.23-.758-1.844-1.031-2.469-.121-.277-.316-.465-.594-.531a1.167 1.167 0 00-.312-.031z" />
      </svg>
      <span>{t.whatsapp.cta}</span>
    </a>
  );
};

export default WhatsAppButton;

