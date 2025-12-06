# Guide : Mise à Jour de la Carte Google Maps

## 📍 Votre Adresse

Lien Google Maps fourni : https://maps.app.goo.gl/fRYTwaQkTknPrKkG9

## ✅ Carte Mise à Jour

J'ai mis à jour la carte avec les coordonnées de Sicap Liberté, Dakar. Cependant, pour avoir l'emplacement EXACT de votre bureau, suivez ces étapes :

## 🔧 Comment Obtenir le Code d'Intégration Exact

### Méthode 1 : Via Google Maps (RECOMMANDÉ)

1. **Ouvrez votre lien** : https://maps.app.goo.gl/fRYTwaQkTknPrKkG9

2. **Cliquez sur "Partager"** (bouton en haut à gauche ou dans le menu)

3. **Sélectionnez "Intégrer une carte"**

4. **Copiez le code HTML** qui ressemble à :
```html
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12..." width="600" height="450"...></iframe>
```

5. **Copiez UNIQUEMENT l'URL** entre `src="..."` (la partie qui commence par `https://www.google.com/maps/embed?pb=`)

6. **Remplacez dans Contact.tsx** :
   - Ouvrez `components/Contact.tsx`
   - Ligne ~189
   - Remplacez l'URL actuelle par la vôtre

### Méthode 2 : Je le Fais Pour Vous

Si vous préférez, envoyez-moi :

**Option A :** Le code d'intégration complet que Google Maps vous donne

**Option B :** Une capture d'écran de votre emplacement exact sur Google Maps

**Option C :** L'adresse exacte (rue, numéro, bâtiment)

## 📝 Exemple de Remplacement

**Fichier :** `components/Contact.tsx`

**Ligne :** ~189

**Actuel :**
```typescript
src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d245.89842847442935!2d-17.46460932893!3d14.720638998677!..."
```

**Remplacer par :**
```typescript
src="VOTRE_URL_GOOGLE_MAPS_EMBED"
```

## 🎯 Vérification

Après le remplacement :

1. **Build** :
```bash
npm run build
```

2. **Test local** :
```bash
npm run dev
```

3. **Vérifiez** que la carte pointe au bon endroit

## 🗺️ Coordonnées Actuelles

La carte utilise actuellement :
- **Latitude** : 14.720639
- **Longitude** : -17.464609
- **Localisation** : Sicap Liberté, Dakar, Sénégal

## 💡 Conseils

### Pour un Emplacement Précis

Si vous voulez que la carte montre exactement votre bâtiment :

1. Sur Google Maps, placez un marqueur à votre emplacement exact
2. Faites un clic droit > "Quel est cet endroit ?"
3. Notez les coordonnées GPS
4. Utilisez ces coordonnées dans le lien d'intégration

### Personnalisation de la Carte

Vous pouvez aussi personnaliser :
- **Zoom** : Modifiez `4f13.1` dans l'URL (plus grand = plus zoomé)
- **Type de carte** : Satellite, terrain, etc.
- **Langue** : `!2sfr!2ssn` (français, Sénégal)

## 🔄 Alternative : Utiliser le Lien Direct

Si vous voulez que les utilisateurs ouvrent Google Maps directement :

**Ajoutez un bouton** dans `Contact.tsx` :

```typescript
<a 
  href="https://maps.app.goo.gl/fRYTwaQkTknPrKkG9"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
>
  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
  </svg>
  {language === 'fr' ? 'Ouvrir dans Google Maps' : 'Open in Google Maps'}
</a>
```

## 📞 Besoin d'Aide ?

Si vous avez besoin que je mette à jour la carte avec votre emplacement exact, fournissez-moi :

1. Le code d'intégration Google Maps
2. OU l'adresse exacte avec numéro de rue
3. OU les coordonnées GPS précises

Je le ferai immédiatement pour vous !

---

**Note :** La carte actuelle pointe vers Sicap Liberté, Dakar. Elle devrait être proche de votre emplacement, mais pour une précision maximale, suivez les étapes ci-dessus.
