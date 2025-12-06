# Emane Digital - Site Web Conforme Google AdSense

Site web professionnel pour Emane Digital, entièrement optimisé et conforme aux exigences de Google AdSense.

## 🎯 Statut du Projet

✅ **100% Prêt pour Google AdSense**

Toutes les exigences AdSense ont été implémentées :
- ✅ Pages légales (Privacy Policy, Terms, Cookies)
- ✅ Contenu original de qualité (5 articles de blog riches)
- ✅ Navigation professionnelle
- ✅ SEO optimisé (sitemap, meta tags, structured data)
- ✅ Conformité GDPR (cookie consent)
- ✅ Design moderne et responsive
- ✅ Performance optimale

## 🚀 Démarrage Rapide

### Prérequis
- Node.js (v16 ou supérieur)

### Installation

```bash
npm install
```

### Développement

```bash
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

### Build Production

```bash
npm run build
```

Les fichiers de production seront dans le dossier `dist/`

### Prévisualisation du Build

```bash
npm run preview
```

## 📁 Structure du Projet

```
emane-digital/
├── components/           # Composants React
│   ├── About.tsx        # Page À propos
│   ├── Blog.tsx         # Liste des articles
│   ├── BlogPost.tsx     # Article individuel
│   ├── CookieConsent.tsx # Bannière cookies
│   ├── CookiePolicy.tsx # Politique cookies
│   ├── FAQ.tsx          # Questions fréquentes
│   ├── PrivacyPolicy.tsx # Politique confidentialité
│   ├── TermsOfService.tsx # Conditions d'utilisation
│   └── ...              # Autres composants
├── public/              # Fichiers statiques
│   ├── sitemap.xml      # Plan du site
│   ├── robots.txt       # Configuration crawlers
│   └── ...              # Images, favicon
├── blogData.ts          # Données des articles (5 articles)
├── translations.ts      # Traductions FR/EN
├── App.tsx              # Application principale
├── index.html           # HTML avec SEO
└── .htaccess            # Configuration serveur
```

## 📝 Pages Disponibles

### Pages Principales
- `/` - Page d'accueil
- `/about` - À propos
- `/blog` - Blog
- `/blog/:slug` - Articles individuels
- `/faq` - FAQ

### Pages Légales (Requises pour AdSense)
- `/privacy` - Politique de Confidentialité
- `/terms` - Conditions d'Utilisation
- `/cookies` - Politique des Cookies

## 📚 Articles de Blog

5 articles riches et détaillés (bilingues FR/EN) :

1. **Transformation Numérique des PME en Afrique** (8 min)
2. **Intelligence Artificielle au Service du Client** (7 min)
3. **SEO Local pour Entreprises Africaines** (10 min)
4. **Applications Mobiles vs Sites Web** (12 min)
5. **Cybersécurité pour les PME** (15 min)

## 🌍 Langues

Le site est entièrement bilingue :
- 🇫🇷 Français
- 🇬🇧 English

Changement de langue via le toggle dans le header.

## 🔧 Configuration AdSense

### Avant Soumission

1. **Personnaliser les informations**
   - Modifier le numéro d'enregistrement dans `components/TermsOfService.tsx` (ligne 71)
   - Vérifier les informations de contact

2. **Déployer le site**
   - Uploader le contenu du dossier `dist/` sur votre serveur
   - Vérifier que HTTPS fonctionne
   - Tester toutes les pages

3. **Configurer Analytics (Optionnel mais recommandé)**
   - Créer un compte Google Analytics 4
   - Ajouter le code dans `index.html` (ligne 73)

### Après Approbation AdSense

1. **Ajouter le code AdSense**
   - Décommenter et compléter la ligne 70 de `index.html`
   - Remplacer `ca-pub-XXXXXXXXXXXXXXXX` par votre ID

2. **Créer des emplacements d'annonces**
   - Créer un composant `AdSenseAd.tsx`
   - Placer des annonces dans les pages

## 📊 SEO

### Sitemap
Accessible à : `https://votredomaine.com/sitemap.xml`

### Robots.txt
Accessible à : `https://votredomaine.com/robots.txt`

### Meta Tags
- ✅ Title optimisé
- ✅ Meta description
- ✅ Open Graph (Facebook)
- ✅ Twitter Cards
- ✅ Structured Data (JSON-LD)

## 🔒 Sécurité

- ✅ HTTPS forcé
- ✅ Headers de sécurité (CSP, X-Frame-Options, etc.)
- ✅ Protection fichiers sensibles
- ✅ Conformité GDPR

## 🎨 Technologies

- **Frontend**: React 19, TypeScript
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Markdown**: React Markdown
- **Build**: Vite

## 📞 Contact

**Emane Digital**
- 📍 Sicap Liberté, Dakar, Sénégal
- 📧 emanedigital@gmail.com
- 📱 +221 76 243 87 52

## 📄 Licence

© 2025 Emane Digital. Tous droits réservés.

---

## 🎯 Checklist Avant Soumission AdSense

- [ ] Site déployé et accessible publiquement
- [ ] HTTPS activé et fonctionnel
- [ ] Toutes les pages testées
- [ ] Informations de contact vérifiées
- [ ] Numéro d'enregistrement mis à jour
- [ ] Google Analytics configuré (optionnel)
- [ ] Sitemap accessible
- [ ] Robots.txt accessible
- [ ] Cookie consent fonctionnel
- [ ] Contenu vérifié (pas de fautes)

**Une fois tout vérifié, vous pouvez soumettre votre site à Google AdSense ! 🚀**
