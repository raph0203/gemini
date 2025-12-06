import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configuration
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// Catégories et sujets possibles
const categories = [
    { fr: 'Transformation Numérique', en: 'Digital Transformation' },
    { fr: 'Intelligence Artificielle', en: 'Artificial Intelligence' },
    { fr: 'SEO & Marketing', en: 'SEO & Marketing' },
    { fr: 'Développement Web', en: 'Web Development' },
    { fr: 'Cybersécurité', en: 'Cybersecurity' },
    { fr: 'E-commerce', en: 'E-commerce' },
    { fr: 'Mobile', en: 'Mobile' },
];

const topics = [
    'Les tendances du digital en Afrique',
    'Comment améliorer votre présence en ligne',
    'Les outils essentiels pour les PME',
    'Stratégies de croissance digitale',
    'L\'importance de la sécurité en ligne',
    'Optimisation de la performance web',
    'Marketing digital pour les entreprises africaines',
    'L\'avenir du e-commerce en Afrique',
    'Comment choisir les bonnes technologies',
    'ROI de la transformation numérique',
];

// Fonction pour générer un slug
function generateSlug(title: string): string {
    return title
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

// Fonction pour générer un article avec Gemini
async function generateArticle() {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    // Choisir une catégorie et un sujet aléatoire
    const category = categories[Math.floor(Math.random() * categories.length)];
    const topic = topics[Math.floor(Math.random() * topics.length)];

    const prompt = `
Tu es un expert en rédaction de contenu pour un blog de transformation numérique africain (Emane Digital).

Génère un article de blog complet et professionnel sur le sujet suivant :
Catégorie : ${category.fr}
Sujet : ${topic}

L'article doit :
1. Être informatif et engageant
2. Contenir des exemples concrets pour les PME africaines
3. Inclure des conseils pratiques
4. Être optimisé pour le SEO
5. Avoir une longueur de 1500-2000 mots
6. Inclure des sections avec titres H2 et H3
7. Se terminer par un appel à l'action vers Emane Digital

Format de réponse (JSON) :
{
  "title_fr": "Titre en français (max 60 caractères)",
  "title_en": "Title in English (max 60 characters)",
  "excerpt_fr": "Résumé en français (150-160 caractères)",
  "excerpt_en": "Summary in English (150-160 characters)",
  "content_fr": "Contenu complet en français au format Markdown",
  "content_en": "Full content in English in Markdown format",
  "tags": ["tag1", "tag2", "tag3", "tag4"]
}

Réponds UNIQUEMENT avec le JSON, sans texte avant ou après.
`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Nettoyer la réponse pour extraire le JSON
        let jsonText = text.trim();
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        }

        const articleData = JSON.parse(jsonText);

        return {
            ...articleData,
            category,
        };
    } catch (error) {
        console.error('Erreur lors de la génération de l\'article:', error);
        throw error;
    }
}

// Fonction pour lire le fichier blogData.ts actuel
function readBlogData(): string {
    const blogDataPath = path.join(__dirname, '..', 'blogData.ts');
    return fs.readFileSync(blogDataPath, 'utf-8');
}

// Fonction pour ajouter un nouvel article
function addArticleToBlogData(articleData: any): void {
    const blogDataPath = path.join(__dirname, '..', 'blogData.ts');
    let content = readBlogData();

    // Lire le fichier actuel pour obtenir le dernier ID
    const idMatches = content.match(/id: '(\d+)'/g);
    const lastId = idMatches ? Math.max(...idMatches.map(m => parseInt(m.match(/\d+/)![0]))) : 0;
    const newId = (lastId + 1).toString();

    // Générer le slug
    const slug = generateSlug(articleData.title_fr);

    // Date du jour
    const today = new Date().toISOString().split('T')[0];

    // Temps de lecture estimé (basé sur le nombre de mots)
    const wordCount = articleData.content_fr.split(/\s+/).length;
    const readTime = Math.ceil(wordCount / 200); // 200 mots par minute

    // Générer le nom de l'image
    const imageName = `/blog-${slug}.png`;

    // Créer le nouvel article
    const newArticle = `    {
        id: '${newId}',
        slug: '${slug}',
        title: {
            fr: '${articleData.title_fr.replace(/'/g, "\\'")}',
            en: '${articleData.title_en.replace(/'/g, "\\'")}',
        },
        excerpt: {
            fr: '${articleData.excerpt_fr.replace(/'/g, "\\'")}',
            en: '${articleData.excerpt_en.replace(/'/g, "\\'")}',
        },
        content: {
            fr: \`${articleData.content_fr.replace(/`/g, '\\`')}\`,
            en: \`${articleData.content_en.replace(/`/g, '\\`')}\`,
        },
        category: {
            fr: '${articleData.category.fr}',
            en: '${articleData.category.en}',
        },
        author: 'Emane Digital',
        date: '${today}',
        readTime: ${readTime},
        image: '${imageName}',
        tags: ${JSON.stringify(articleData.tags)},
    },`;

    // Trouver la position pour insérer le nouvel article (avant le dernier ']')
    const lastBracketIndex = content.lastIndexOf('];');
    content = content.slice(0, lastBracketIndex) + newArticle + '\n' + content.slice(lastBracketIndex);

    // Écrire le fichier mis à jour
    fs.writeFileSync(blogDataPath, content, 'utf-8');

    console.log(`✅ Article ajouté avec succès !`);
    console.log(`   ID: ${newId}`);
    console.log(`   Slug: ${slug}`);
    console.log(`   Titre: ${articleData.title_fr}`);
    console.log(`   Image: ${imageName}`);
}

// Fonction principale
async function main() {
    console.log('🚀 Génération d\'un nouvel article de blog...\n');

    try {
        // Vérifier la clé API
        if (!GEMINI_API_KEY) {
            throw new Error('GEMINI_API_KEY non définie dans les variables d\'environnement');
        }

        // Générer l'article
        console.log('📝 Génération du contenu avec Gemini AI...');
        const articleData = await generateArticle();

        // Ajouter l'article au fichier blogData.ts
        console.log('\n💾 Ajout de l\'article à blogData.ts...');
        addArticleToBlogData(articleData);

        console.log('\n✨ Article généré et ajouté avec succès !');
        console.log('\n⚠️  N\'oubliez pas de générer l\'image correspondante !');

    } catch (error) {
        console.error('❌ Erreur:', error);
        process.exit(1);
    }
}

// Exécuter le script
main();
