import type { PortfolioItem } from './types';

export type Language = 'fr' | 'en';

type ServiceKey = 'web' | 'mobile' | 'design' | 'chatbot' | 'seo' | 'branding';

interface TranslatedServiceItem {
  key: ServiceKey;
  title: string;
  description: string;
}

interface TranslationContent {
  header: {
    navLinks: { href: string; label: string }[];
    cta: string;
  };
  hero: {
    line1: string;
    line2: string;
    subtitle: string;
    primaryCta: string;
  };
  services: {
    heading: string;
    subheading: string;
    items: TranslatedServiceItem[];
  };
  portfolio: {
    heading: string;
    subheading: string;
    items: (PortfolioItem & { key: string })[];
  };
  visuals: {
    heading: string;
    subheading: string;
    altPrefix: string;
  };
  contact: {
    heading: string;
    subheading: string;
    placeholders: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
    submit: string;
    statusSuccess: string;
  };
  footer: {
    copyright: string;
    links: {
      privacy: string;
      terms: string;
      cookies: string;
      about: string;
      blog: string;
      faq: string;
    };
  };
  languageToggle: {
    label: string;
  };
  whatsapp: {
    cta: string;
    defaultMessage: string;
  };
  privacy: {
    title: string;
    lastUpdated: string;
    sections: {
      intro: { title: string; content: string };
      dataCollection: { title: string; content: string };
      dataUse: { title: string; content: string };
      cookies: { title: string; content: string };
      rights: { title: string; content: string };
      contact: { title: string; content: string };
    };
  };
  terms: {
    title: string;
    lastUpdated: string;
    sections: {
      intro: { title: string; content: string };
      services: { title: string; content: string };
      intellectual: { title: string; content: string };
      liability: { title: string; content: string };
      modifications: { title: string; content: string };
    };
  };
  cookiePolicy: {
    title: string;
    lastUpdated: string;
    sections: {
      intro: { title: string; content: string };
      types: { title: string; content: string };
      management: { title: string; content: string };
    };
  };
  about: {
    title: string;
    mission: { title: string; content: string };
    vision: { title: string; content: string };
    values: { title: string; items: string[] };
    team: { title: string; content: string };
  };
  blog: {
    title: string;
    subtitle: string;
    readMore: string;
    categories: string;
    allCategories: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: { question: string; answer: string }[];
  };
  cookieConsent: {
    message: string;
    accept: string;
    decline: string;
    learnMore: string;
  };
}

export const translations: Record<Language, TranslationContent> = {
  fr: {
    header: {
      navLinks: [
        { href: '#services', label: 'Services' },
        { href: '#portfolio', label: 'Portfolio' },
        { href: '#visuals', label: 'Contenus' },
        { href: '/blog', label: 'Blog' },
        { href: '#contact', label: 'Contact' },
      ],
      cta: 'Devis Gratuit',
    },
    hero: {
      line1: 'Votre Partenaire pour la',
      line2: 'Transformation Numérique',
      subtitle:
        "Nous concevons des solutions innovantes pour propulser votre entreprise dans l'ère du digital.",
      primaryCta: 'Découvrir nos services',
    },
    services: {
      heading: 'Nos Services',
      subheading: 'Des solutions complètes pour accompagner votre croissance numérique.',
      items: [
        {
          key: 'web',
          title: 'Développement Web',
          description:
            "Création d'applications et de sites web modernes, performants et sur mesure pour répondre à vos besoins spécifiques.",
        },
        {
          key: 'mobile',
          title: 'Développement Mobile',
          description:
            'Conception d’applications mobiles natives et hybrides pour iOS et Android, offrant une expérience fluide.',
        },
        {
          key: 'design',
          title: 'Création Graphique',
          description:
            'Identité visuelle, logos, et supports de communication pour une marque forte et cohérente.',
        },
        {
          key: 'chatbot',
          title: 'Chatbots IA',
          description:
            'Intégration de chatbots intelligents pour automatiser le support client et améliorer l’engagement.',
        },
        {
          key: 'seo',
          title: 'SEO & Référencement',
          description:
            'Optimisation de votre visibilité sur les moteurs de recherche pour attirer un trafic qualifié.',
        },
        {
          key: 'branding',
          title: 'Flocage & Branding',
          description:
            'Marquage de véhicules et supports pour une communication visuelle impactante en déplacement.',
        },
      ],
    },
    portfolio: {
      heading: 'Notre Portfolio',
      subheading: 'Découvrez quelques-unes de nos réalisations qui inspirent la confiance.',
      items: [
        {
          key: 'ecommerce',
          imageUrl: 'e_commerce.png',
          title: 'Plateforme E-commerce',
          category: 'création de site web',
          description: 'Solution complète pour la vente en ligne avec un design moderne.',
        },
        {
          key: 'chat',
          imageUrl: 'applichat.png',
          title: 'Application de chat',
          category: "Développement d'application",
          description: 'Chat citoyen sécurisé.',
        },
        {
          key: 'branding',
          imageUrl: 'logo_elegancia.png',
          title: 'Identité de Marque',
          category: 'Création Grahique',
          description: "Création de logo pour un entrepreneur.",
        },
        {
          key: 'chatbot',
          imageUrl: 'chatbot.png',
          title: 'Chatbot personnalisé',
          category: 'Chatbots IA',
          description: 'Agent conversationnel spécialisé exclusivement dans le demaine de la culture générale.',
        },
        {
          key: 'seo',
          imageUrl: 'seo.png',
          title: 'Campagne SEO Locale',
          category: 'SEO',
          description: 'Amélioration de la visibilité d’un site web.',
        },
        {
          key: 'pub',
          imageUrl: 'affiche.jpg',
          title: "conception d'affiche publicitaire",
          category: 'création graphique',
          description: 'Affiche publicitaire pour un entrepreneur.',
        },
      ],
    },
    visuals: {
      heading: 'Contenus Visuels',
      subheading: 'Un aperçu de notre univers créatif et de nos inspirations.',
      altPrefix: 'Contenu visuel',
    },
    contact: {
      heading: 'Nous Contacter',
      subheading: 'Un projet en tête ? Discutons-en ensemble.',
      placeholders: {
        name: 'Votre Nom',
        email: 'Votre Email',
        subject: 'Sujet',
        message: 'Votre Message',
      },
      submit: 'Envoyer le Message',
      statusSuccess: 'Merci ! Votre message a été envoyé.',
    },
    footer: {
      copyright: 'Emane Digital. Tous droits réservés.',
      links: {
        privacy: 'Politique de Confidentialité',
        terms: "Conditions d'Utilisation",
        cookies: 'Politique des Cookies',
        about: 'À Propos',
        blog: 'Blog',
        faq: 'FAQ',
      },
    },
    languageToggle: {
      label: 'Langue',
    },
    whatsapp: {
      cta: 'Discuter sur WhatsApp',
      defaultMessage: 'Bonjour Emane Digital, je souhaite en savoir plus sur vos services.',
    },
    privacy: {
      title: 'Politique de Confidentialité',
      lastUpdated: 'Dernière mise à jour : Décembre 2025',
      sections: {
        intro: {
          title: 'Introduction',
          content: 'Chez Emane Digital, nous prenons la protection de vos données personnelles très au sérieux. Cette politique de confidentialité explique comment nous collectons, utilisons et protégeons vos informations.',
        },
        dataCollection: {
          title: 'Collecte de Données',
          content: 'Nous collectons les informations que vous nous fournissez directement via nos formulaires de contact, notamment votre nom, email, et message. Nous collectons également des données techniques comme votre adresse IP et les cookies pour améliorer votre expérience.',
        },
        dataUse: {
          title: 'Utilisation des Données',
          content: 'Vos données sont utilisées uniquement pour répondre à vos demandes, améliorer nos services, et vous envoyer des informations pertinentes si vous y consentez. Nous ne vendons jamais vos données à des tiers.',
        },
        cookies: {
          title: 'Cookies',
          content: 'Nous utilisons des cookies pour améliorer votre expérience de navigation et analyser le trafic de notre site. Vous pouvez gérer vos préférences de cookies via notre bannière de consentement.',
        },
        rights: {
          title: 'Vos Droits',
          content: 'Conformément au RGPD, vous avez le droit d\'accéder, modifier, ou supprimer vos données personnelles. Vous pouvez également vous opposer au traitement de vos données. Contactez-nous à emanedigital@gmail.com pour exercer vos droits.',
        },
        contact: {
          title: 'Contact',
          content: 'Pour toute question concernant cette politique, contactez-nous à emanedigital@gmail.com ou au +221 76 243 87 52.',
        },
      },
    },
    terms: {
      title: "Conditions d'Utilisation",
      lastUpdated: 'Dernière mise à jour : Décembre 2025',
      sections: {
        intro: {
          title: 'Acceptation des Conditions',
          content: 'En accédant et en utilisant le site web d\'Emane Digital, vous acceptez d\'être lié par ces conditions d\'utilisation. Si vous n\'acceptez pas ces conditions, veuillez ne pas utiliser notre site.',
        },
        services: {
          title: 'Description des Services',
          content: 'Emane Digital fournit des services de transformation numérique incluant le développement web et mobile, la création graphique, le SEO, et l\'intégration de chatbots IA. Tous nos services sont fournis "en l\'état".',
        },
        intellectual: {
          title: 'Propriété Intellectuelle',
          content: 'Tout le contenu présent sur ce site, incluant les textes, images, logos, et code, est la propriété d\'Emane Digital et est protégé par les lois sur la propriété intellectuelle. Toute reproduction non autorisée est interdite.',
        },
        liability: {
          title: 'Limitation de Responsabilité',
          content: 'Emane Digital ne peut être tenu responsable des dommages directs ou indirects résultant de l\'utilisation de notre site ou de nos services. Nous nous efforçons de maintenir notre site à jour et sans erreur, mais ne garantissons pas son fonctionnement ininterrompu.',
        },
        modifications: {
          title: 'Modifications',
          content: 'Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications prendront effet dès leur publication sur cette page. Nous vous encourageons à consulter régulièrement cette page.',
        },
      },
    },
    cookiePolicy: {
      title: 'Politique des Cookies',
      lastUpdated: 'Dernière mise à jour : Décembre 2025',
      sections: {
        intro: {
          title: 'Qu\'est-ce qu\'un Cookie ?',
          content: 'Un cookie est un petit fichier texte stocké sur votre appareil lorsque vous visitez un site web. Les cookies nous aident à améliorer votre expérience en mémorisant vos préférences et en analysant l\'utilisation du site.',
        },
        types: {
          title: 'Types de Cookies Utilisés',
          content: 'Nous utilisons des cookies essentiels (nécessaires au fonctionnement du site), des cookies analytiques (pour comprendre comment vous utilisez notre site), et des cookies publicitaires (pour afficher des annonces pertinentes via Google AdSense).',
        },
        management: {
          title: 'Gestion des Cookies',
          content: 'Vous pouvez gérer vos préférences de cookies via notre bannière de consentement ou dans les paramètres de votre navigateur. Notez que bloquer certains cookies peut affecter votre expérience sur notre site.',
        },
      },
    },
    about: {
      title: 'À Propos d\'Emane Digital',
      mission: {
        title: 'Notre Mission',
        content: 'Emane Digital a pour mission d\'accompagner les entreprises dans leur transformation numérique en fournissant des solutions innovantes, performantes et sur mesure. Nous croyons que chaque entreprise mérite une présence digitale qui reflète son identité et ses ambitions.',
      },
      vision: {
        title: 'Notre Vision',
        content: 'Devenir le partenaire de référence en transformation numérique en Afrique de l\'Ouest, en combinant expertise technique, créativité et engagement envers nos clients.',
      },
      values: {
        title: 'Nos Valeurs',
        items: [
          'Innovation : Nous restons à la pointe des technologies pour offrir les meilleures solutions.',
          'Excellence : Nous visons la qualité dans chaque projet que nous réalisons.',
          'Transparence : Nous communiquons clairement avec nos clients à chaque étape.',
          'Engagement : Nous nous investissons pleinement dans la réussite de nos clients.',
        ],
      },
      team: {
        title: 'Notre Équipe',
        content: 'Basée à Dakar, Sénégal, notre équipe est composée de développeurs, designers et consultants passionnés par le digital. Nous combinons expertise locale et standards internationaux pour créer des solutions qui font la différence.',
      },
    },
    blog: {
      title: 'Blog',
      subtitle: 'Découvrez nos derniers articles sur la transformation numérique',
      readMore: 'Lire la suite',
      categories: 'Catégories',
      allCategories: 'Toutes les catégories',
    },
    faq: {
      title: 'Questions Fréquentes',
      subtitle: 'Trouvez rapidement des réponses à vos questions',
      items: [
        {
          question: 'Quels sont vos délais de réalisation ?',
          answer: 'Les délais varient selon la complexité du projet. Un site vitrine simple peut être réalisé en 2-3 semaines, tandis qu\'une application complexe peut prendre 2-3 mois. Nous établissons un planning détaillé lors de notre première rencontre.',
        },
        {
          question: 'Proposez-vous un service de maintenance ?',
          answer: 'Oui, nous offrons des contrats de maintenance pour assurer le bon fonctionnement de votre site ou application. Cela inclut les mises à jour de sécurité, les corrections de bugs, et les améliorations continues.',
        },
        {
          question: 'Travaillez-vous avec des clients internationaux ?',
          answer: 'Absolument ! Bien que basés à Dakar, nous travaillons avec des clients partout dans le monde. Nous utilisons des outils de collaboration en ligne pour une communication fluide.',
        },
        {
          question: 'Quels sont vos tarifs ?',
          answer: 'Nos tarifs dépendent de la complexité et de l\'étendue du projet. Nous proposons toujours un devis gratuit et détaillé après avoir compris vos besoins. Contactez-nous pour discuter de votre projet.',
        },
        {
          question: 'Puis-je gérer mon site moi-même après la livraison ?',
          answer: 'Oui, nous développons des sites avec des systèmes de gestion de contenu (CMS) faciles à utiliser. Nous fournissons également une formation pour vous permettre de gérer votre contenu en toute autonomie.',
        },
      ],
    },
    cookieConsent: {
      message: 'Nous utilisons des cookies pour améliorer votre expérience et afficher des publicités pertinentes. En continuant, vous acceptez notre utilisation des cookies.',
      accept: 'Accepter',
      decline: 'Refuser',
      learnMore: 'En savoir plus',
    },
  },
  en: {
    header: {
      navLinks: [
        { href: '#services', label: 'Services' },
        { href: '#portfolio', label: 'Portfolio' },
        { href: '#visuals', label: 'Visuals' },
        { href: '/blog', label: 'Blog' },
        { href: '#contact', label: 'Contact' },
      ],
      cta: 'Get a Quote',
    },
    hero: {
      line1: 'Your Partner for',
      line2: 'Digital Transformation',
      subtitle: 'We craft innovative solutions that propel your business into the digital era.',
      primaryCta: 'Explore our services',
    },
    services: {
      heading: 'Our Services',
      subheading: 'Comprehensive solutions to support your digital growth.',
      items: [
        {
          key: 'web',
          title: 'Web Development',
          description:
            'Modern, high-performing websites tailored to the exact needs of your business.',
        },
        {
          key: 'mobile',
          title: 'Mobile Development',
          description:
            'Native and hybrid mobile apps for iOS and Android with a seamless user experience.',
        },
        {
          key: 'design',
          title: 'Graphic Design',
          description: 'Visual identities, logos, and marketing assets that keep your brand consistent.',
        },
        {
          key: 'chatbot',
          title: 'AI Chatbots',
          description: 'AI-powered chatbots that automate support and keep your audience engaged.',
        },
        {
          key: 'seo',
          title: 'SEO & Visibility',
          description: 'Search engine optimization to increase qualified traffic and conversions.',
        },
        {
          key: 'branding',
          title: 'Branding & Wraps',
          description:
            'Vehicle wraps and physical branding for impactful on-the-go communication.',
        },
      ],
    },
    portfolio: {
      heading: 'Our Portfolio',
      subheading: 'A selection of projects that earned our clients’ trust.',
      items: [
        {
          key: 'ecommerce',
          imageUrl: 'e_commerce.png',
          title: 'E-commerce Platform',
          category: 'Website Creation',
          description: 'Complete solution for online sales with a modern design.',
        },
        {
          key: 'chat',
          imageUrl: 'applichat.png',
          title: 'Chat Application',
          category: 'App Development',
          description: 'Secure citizen chat.',
        },
        {
          key: 'branding',
          imageUrl: 'logo_elegancia.png',
          title: 'Brand Identity',
          category: 'Graphic Design',
          description: 'Logo creation for an entrepreneur.',
        },
        {
          key: 'chatbot',
          imageUrl: 'chatbot.png',
          title: 'Custom Chatbot',
          category: 'AI Chatbots',
          description: 'Conversational agent specialized exclusively in general knowledge.',
        },
        {
          key: 'seo',
          imageUrl: 'seo.png',
          title: 'Local SEO Campaign',
          category: 'SEO',
          description: 'Improving a website’s visibility.',
        },
        {
          key: 'pub',
          imageUrl: 'affiche.jpg',
          title: 'Advertising Poster Design',
          category: 'Graphic Design',
          description: 'Advertising poster for an entrepreneur.',
        },
      ]
      ,
    },
    visuals: {
      heading: 'Visual Content',
      subheading: 'A look at our creative universe and what inspires us.',
      altPrefix: 'Visual content',
    },
    contact: {
      heading: 'Get in Touch',
      subheading: 'Got a project in mind? Let’s build it together.',
      placeholders: {
        name: 'Your Name',
        email: 'Your Email',
        subject: 'Subject',
        message: 'Your Message',
      },
      submit: 'Send Message',
      statusSuccess: 'Thank you! Your message has been sent.',
    },
    footer: {
      copyright: 'Emane Digital. All rights reserved.',
      links: {
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
        cookies: 'Cookie Policy',
        about: 'About Us',
        blog: 'Blog',
        faq: 'FAQ',
      },
    },
    languageToggle: {
      label: 'Language',
    },
    whatsapp: {
      cta: 'Chat on WhatsApp',
      defaultMessage: 'Hello Emane Digital, I would love to learn more about your services.',
    },
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last Updated: December 2025',
      sections: {
        intro: {
          title: 'Introduction',
          content: 'At Emane Digital, we take the protection of your personal data very seriously. This privacy policy explains how we collect, use, and protect your information.',
        },
        dataCollection: {
          title: 'Data Collection',
          content: 'We collect information you provide directly through our contact forms, including your name, email, and message. We also collect technical data such as your IP address and cookies to improve your experience.',
        },
        dataUse: {
          title: 'Data Use',
          content: 'Your data is used solely to respond to your requests, improve our services, and send you relevant information if you consent. We never sell your data to third parties.',
        },
        cookies: {
          title: 'Cookies',
          content: 'We use cookies to enhance your browsing experience and analyze site traffic. You can manage your cookie preferences through our consent banner.',
        },
        rights: {
          title: 'Your Rights',
          content: 'In accordance with GDPR, you have the right to access, modify, or delete your personal data. You can also object to the processing of your data. Contact us at emanedigital@gmail.com to exercise your rights.',
        },
        contact: {
          title: 'Contact',
          content: 'For any questions regarding this policy, contact us at emanedigital@gmail.com or +221 76 243 87 52.',
        },
      },
    },
    terms: {
      title: 'Terms of Service',
      lastUpdated: 'Last Updated: December 2025',
      sections: {
        intro: {
          title: 'Acceptance of Terms',
          content: 'By accessing and using the Emane Digital website, you agree to be bound by these terms of service. If you do not accept these terms, please do not use our site.',
        },
        services: {
          title: 'Service Description',
          content: 'Emane Digital provides digital transformation services including web and mobile development, graphic design, SEO, and AI chatbot integration. All our services are provided "as is".',
        },
        intellectual: {
          title: 'Intellectual Property',
          content: 'All content on this site, including text, images, logos, and code, is the property of Emane Digital and is protected by intellectual property laws. Any unauthorized reproduction is prohibited.',
        },
        liability: {
          title: 'Limitation of Liability',
          content: 'Emane Digital cannot be held responsible for direct or indirect damages resulting from the use of our site or services. We strive to keep our site up-to-date and error-free, but do not guarantee uninterrupted operation.',
        },
        modifications: {
          title: 'Modifications',
          content: 'We reserve the right to modify these terms at any time. Modifications will take effect upon publication on this page. We encourage you to review this page regularly.',
        },
      },
    },
    cookiePolicy: {
      title: 'Cookie Policy',
      lastUpdated: 'Last Updated: December 2025',
      sections: {
        intro: {
          title: 'What is a Cookie?',
          content: 'A cookie is a small text file stored on your device when you visit a website. Cookies help us improve your experience by remembering your preferences and analyzing site usage.',
        },
        types: {
          title: 'Types of Cookies Used',
          content: 'We use essential cookies (necessary for site operation), analytical cookies (to understand how you use our site), and advertising cookies (to display relevant ads via Google AdSense).',
        },
        management: {
          title: 'Cookie Management',
          content: 'You can manage your cookie preferences through our consent banner or in your browser settings. Note that blocking certain cookies may affect your experience on our site.',
        },
      },
    },
    about: {
      title: 'About Emane Digital',
      mission: {
        title: 'Our Mission',
        content: 'Emane Digital\'s mission is to support businesses in their digital transformation by providing innovative, high-performance, and customized solutions. We believe every business deserves a digital presence that reflects its identity and ambitions.',
      },
      vision: {
        title: 'Our Vision',
        content: 'To become the leading partner in digital transformation in West Africa, combining technical expertise, creativity, and commitment to our clients.',
      },
      values: {
        title: 'Our Values',
        items: [
          'Innovation: We stay at the forefront of technology to offer the best solutions.',
          'Excellence: We aim for quality in every project we undertake.',
          'Transparency: We communicate clearly with our clients at every step.',
          'Commitment: We fully invest in our clients\' success.',
        ],
      },
      team: {
        title: 'Our Team',
        content: 'Based in Dakar, Senegal, our team consists of developers, designers, and consultants passionate about digital. We combine local expertise with international standards to create solutions that make a difference.',
      },
    },
    blog: {
      title: 'Blog',
      subtitle: 'Discover our latest articles on digital transformation',
      readMore: 'Read more',
      categories: 'Categories',
      allCategories: 'All categories',
    },
    faq: {
      title: 'Frequently Asked Questions',
      subtitle: 'Find quick answers to your questions',
      items: [
        {
          question: 'What are your delivery timelines?',
          answer: 'Timelines vary depending on project complexity. A simple showcase website can be completed in 2-3 weeks, while a complex application may take 2-3 months. We establish a detailed schedule during our first meeting.',
        },
        {
          question: 'Do you offer maintenance services?',
          answer: 'Yes, we offer maintenance contracts to ensure the smooth operation of your site or application. This includes security updates, bug fixes, and continuous improvements.',
        },
        {
          question: 'Do you work with international clients?',
          answer: 'Absolutely! Although based in Dakar, we work with clients worldwide. We use online collaboration tools for seamless communication.',
        },
        {
          question: 'What are your rates?',
          answer: 'Our rates depend on the complexity and scope of the project. We always provide a free and detailed quote after understanding your needs. Contact us to discuss your project.',
        },
        {
          question: 'Can I manage my site myself after delivery?',
          answer: 'Yes, we develop sites with easy-to-use content management systems (CMS). We also provide training to enable you to manage your content independently.',
        },
      ],
    },
    cookieConsent: {
      message: 'We use cookies to improve your experience and display relevant ads. By continuing, you accept our use of cookies.',
      accept: 'Accept',
      decline: 'Decline',
      learnMore: 'Learn more',
    },
  },
};

