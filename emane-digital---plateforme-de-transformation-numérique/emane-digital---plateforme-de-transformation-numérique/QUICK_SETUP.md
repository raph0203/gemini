# 🚀 Configuration Rapide - Blog Automatique

## Étapes à Suivre (5 minutes)

### 1️⃣ Obtenir une Clé API Gemini

1. Allez sur https://makersuite.google.com/app/apikey
2. Connectez-vous avec votre compte Google
3. Cliquez sur **"Create API Key"**
4. Copiez la clé (commence par `AIza...`)

### 2️⃣ Ajouter la Clé à GitHub

1. Allez sur votre repository GitHub
2. Cliquez sur **Settings** (⚙️)
3. Dans le menu de gauche : **Secrets and variables** > **Actions**
4. Cliquez sur **New repository secret**
5. Remplissez :
   - **Name** : `GEMINI_API_KEY`
   - **Secret** : Collez votre clé API
6. Cliquez sur **Add secret**

### 3️⃣ Activer les Permissions

1. Toujours dans **Settings**
2. Allez dans **Actions** > **General**
3. Descendez jusqu'à "Workflow permissions"
4. Sélectionnez **"Read and write permissions"**
5. Cliquez sur **Save**

### 4️⃣ Installer les Dépendances

```bash
npm install
```

### 5️⃣ Tester Localement (Optionnel)

```bash
# Windows PowerShell
$env:GEMINI_API_KEY="votre-clé-api"
npm run generate:blog

# Windows CMD
set GEMINI_API_KEY=votre-clé-api
npm run generate:blog

# Linux/Mac
export GEMINI_API_KEY="votre-clé-api"
npm run generate:blog
```

### 6️⃣ Pousser sur GitHub

```bash
git add .
git commit -m "✨ Add automated blog generation"
git push
```

## ✅ C'est Tout !

Votre blog générera automatiquement un article **chaque lundi à 10h00** (heure de Dakar).

## 🧪 Tester Manuellement

1. Allez dans l'onglet **Actions** de votre repository
2. Cliquez sur **"Generate Weekly Blog Post"**
3. Cliquez sur **"Run workflow"**
4. Sélectionnez la branche `main`
5. Cliquez sur **"Run workflow"**

Attendez 1-2 minutes, un nouvel article sera ajouté !

## 📅 Calendrier

- **Lundi 10h00** : Nouvel article généré
- **Automatique** : Commit et push
- **Immédiat** : Site mis à jour

## ⚠️ Important

**Images :** Le script génère le nom de l'image mais ne crée pas l'image elle-même.

**Solutions :**
1. Générer manuellement avec mon outil (je peux le faire)
2. Utiliser un placeholder temporaire
3. Ajouter un script de génération d'images (future amélioration)

## 🆘 Besoin d'Aide ?

Consultez le fichier `AUTO_BLOG_GENERATION.md` pour la documentation complète.

---

**Prêt à automatiser votre blog ! 🎉**
