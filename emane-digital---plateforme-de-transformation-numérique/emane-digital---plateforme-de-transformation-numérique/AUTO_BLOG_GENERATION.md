# 🤖 Génération Automatique d'Articles de Blog

Ce système génère automatiquement un nouvel article de blog **chaque lundi à 9h00 UTC** (10h00 heure de Dakar) en utilisant l'IA Gemini.

## 📋 Table des Matières

- [Fonctionnement](#fonctionnement)
- [Configuration](#configuration)
- [Utilisation](#utilisation)
- [Personnalisation](#personnalisation)
- [Dépannage](#dépannage)

## 🎯 Fonctionnement

### Architecture

```
┌─────────────────┐
│  GitHub Actions │  ← Exécution chaque lundi
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Script Node.js │  ← Génère l'article
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Gemini AI     │  ← Crée le contenu
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   blogData.ts   │  ← Article ajouté
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Git Commit     │  ← Sauvegarde auto
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   Déploiement   │  ← Site mis à jour
└─────────────────┘
```

### Processus Détaillé

1. **Déclenchement** : Chaque lundi à 9h00 UTC
2. **Génération** : Gemini AI crée un article complet (FR + EN)
3. **Ajout** : L'article est ajouté à `blogData.ts`
4. **Commit** : Les changements sont automatiquement commit
5. **Push** : Le code est poussé sur GitHub
6. **Build** : Le site est reconstruit
7. **Déploiement** : Le nouveau site est déployé

## ⚙️ Configuration

### 1. Clé API Gemini

#### Obtenir une Clé API

1. Allez sur [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Cliquez sur "Create API Key"
3. Copiez la clé générée

#### Ajouter la Clé à GitHub

1. Allez dans votre repository GitHub
2. Cliquez sur **Settings** > **Secrets and variables** > **Actions**
3. Cliquez sur **New repository secret**
4. Nom : `GEMINI_API_KEY`
5. Valeur : Collez votre clé API
6. Cliquez sur **Add secret**

### 2. Permissions GitHub Actions

1. Allez dans **Settings** > **Actions** > **General**
2. Sous "Workflow permissions", sélectionnez :
   - ✅ **Read and write permissions**
3. Cliquez sur **Save**

### 3. Installation des Dépendances

```bash
npm install
```

Cela installera :
- `@google/generative-ai` : SDK Gemini
- `tsx` : Exécuteur TypeScript

## 🚀 Utilisation

### Génération Automatique

**Aucune action requise !** 

Le système génère automatiquement un article chaque lundi.

### Génération Manuelle

#### Via GitHub Actions

1. Allez dans l'onglet **Actions** de votre repository
2. Sélectionnez le workflow "Generate Weekly Blog Post"
3. Cliquez sur **Run workflow**
4. Sélectionnez la branche `main`
5. Cliquez sur **Run workflow**

#### En Local

```bash
# Définir la clé API
export GEMINI_API_KEY="votre-clé-api"

# Générer un article
npm run generate:blog
```

## 🎨 Personnalisation

### Modifier les Catégories

Éditez `scripts/generate-blog-post.ts` :

```typescript
const categories = [
  { fr: 'Votre Catégorie', en: 'Your Category' },
  // Ajoutez vos catégories ici
];
```

### Modifier les Sujets

```typescript
const topics = [
  'Votre sujet personnalisé',
  'Un autre sujet',
  // Ajoutez vos sujets ici
];
```

### Modifier l'Horaire

Éditez `.github/workflows/generate-blog-post.yml` :

```yaml
schedule:
  # Format: minute heure jour_du_mois mois jour_de_la_semaine
  - cron: '0 9 * * 1'  # Lundi à 9h00 UTC
  
  # Exemples :
  # - cron: '0 8 * * 1'   # Lundi à 8h00 UTC
  # - cron: '0 10 * * 3'  # Mercredi à 10h00 UTC
  # - cron: '0 14 * * 5'  # Vendredi à 14h00 UTC
```

### Modifier le Prompt Gemini

Éditez la fonction `generateArticle()` dans `scripts/generate-blog-post.ts` pour personnaliser le style, le ton, ou la structure des articles.

## 📊 Suivi

### Vérifier les Exécutions

1. Allez dans l'onglet **Actions**
2. Sélectionnez "Generate Weekly Blog Post"
3. Consultez l'historique des exécutions

### Logs

Chaque exécution génère des logs détaillés :
- ✅ Succès de la génération
- 📝 Détails de l'article créé
- ❌ Erreurs éventuelles

## 🛠️ Dépannage

### Problème : L'article n'est pas généré

**Causes possibles :**

1. **Clé API invalide**
   - Vérifiez que `GEMINI_API_KEY` est correctement configurée
   - Vérifiez que la clé est active sur Google AI Studio

2. **Permissions insuffisantes**
   - Vérifiez les permissions GitHub Actions (Read and write)

3. **Quota API dépassé**
   - Vérifiez votre quota sur Google AI Studio
   - Attendez le renouvellement du quota

### Problème : Le commit échoue

**Solution :**
```yaml
# Vérifiez que ces lignes sont dans le workflow
- name: Configure Git
  run: |
    git config --local user.email "action@github.com"
    git config --local user.name "GitHub Action"
```

### Problème : L'article est en double

**Solution :**
Le script vérifie automatiquement les IDs existants. Si un doublon apparaît, vérifiez les logs pour identifier l'erreur.

### Problème : Erreur de parsing JSON

**Cause :** Gemini peut parfois générer un format incorrect.

**Solution :**
Le script nettoie automatiquement la réponse. Si le problème persiste, modifiez le prompt pour être plus explicite sur le format JSON.

## 📝 Format de l'Article Généré

Chaque article contient :

```typescript
{
  id: 'auto-incrémenté',
  slug: 'généré-depuis-le-titre',
  title: { fr: '...', en: '...' },
  excerpt: { fr: '...', en: '...' },
  content: { fr: '...', en: '...' },
  category: { fr: '...', en: '...' },
  author: 'Emane Digital',
  date: 'YYYY-MM-DD',
  readTime: calculé_automatiquement,
  image: '/blog-slug.png',
  tags: ['tag1', 'tag2', 'tag3', 'tag4']
}
```

## 🎯 Bonnes Pratiques

### 1. Révision des Articles

Bien que les articles soient générés automatiquement, il est recommandé de :
- Réviser le contenu chaque semaine
- Corriger les éventuelles erreurs
- Ajouter des exemples spécifiques à votre entreprise

### 2. Images

Le script génère le nom de l'image (`/blog-slug.png`) mais **ne crée pas l'image**.

**Options :**
1. Générer manuellement l'image chaque semaine
2. Utiliser un service d'images automatiques (DALL-E, Midjourney)
3. Créer un script séparé pour générer les images

### 3. SEO

Les articles sont optimisés pour le SEO avec :
- Titres < 60 caractères
- Descriptions 150-160 caractères
- Structure H2/H3
- Mots-clés pertinents

### 4. Sauvegarde

GitHub conserve automatiquement l'historique de tous les articles. Vous pouvez toujours revenir à une version précédente.

## 🔒 Sécurité

### Clé API

- ✅ Stockée dans GitHub Secrets (chiffrée)
- ✅ Jamais exposée dans les logs
- ✅ Accessible uniquement par GitHub Actions

### Commits

- ✅ Signés par GitHub Action
- ✅ Message standardisé : `🤖 Auto-generate weekly blog post [skip ci]`
- ✅ `[skip ci]` évite les boucles infinies

## 📈 Évolutions Futures

### Fonctionnalités Possibles

1. **Génération d'Images Automatique**
   - Intégrer DALL-E ou Stable Diffusion
   - Générer l'image en même temps que l'article

2. **Publication sur Réseaux Sociaux**
   - Partager automatiquement sur Twitter, LinkedIn
   - Utiliser les APIs des plateformes

3. **Analytics**
   - Tracker les performances des articles
   - Ajuster les sujets selon l'engagement

4. **Traduction Automatique**
   - Ajouter plus de langues (arabe, portugais)
   - Utiliser l'API de traduction

5. **Notification**
   - Email de confirmation après génération
   - Slack/Discord notification

## 💡 Conseils

### Optimiser la Qualité

1. **Affinez le Prompt** : Plus le prompt est précis, meilleur est le résultat
2. **Testez Localement** : Générez quelques articles en local avant d'activer l'automatisation
3. **Variez les Sujets** : Ajoutez régulièrement de nouveaux sujets à la liste
4. **Analysez les Performances** : Identifiez quels types d'articles fonctionnent le mieux

### Économiser le Quota API

- Utilisez `gemini-pro` (gratuit jusqu'à un certain quota)
- Limitez la longueur des articles si nécessaire
- Surveillez votre utilisation sur Google AI Studio

## 📞 Support

### Problèmes avec le Script

1. Vérifiez les logs GitHub Actions
2. Testez en local avec `npm run generate:blog`
3. Consultez la documentation Gemini AI

### Problèmes avec GitHub Actions

1. Vérifiez les permissions
2. Consultez les logs d'exécution
3. Vérifiez que les secrets sont configurés

---

## ✅ Checklist de Configuration

- [ ] Clé API Gemini créée
- [ ] Secret `GEMINI_API_KEY` ajouté à GitHub
- [ ] Permissions GitHub Actions configurées (Read and write)
- [ ] Dépendances installées (`npm install`)
- [ ] Test manuel réussi (`npm run generate:blog`)
- [ ] Workflow GitHub Actions activé
- [ ] Premier article automatique généré

**Une fois cette checklist complétée, votre blog sera alimenté automatiquement chaque lundi ! 🎉**
