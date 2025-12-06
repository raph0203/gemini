import React, { useState } from 'react';
import { useLanguage } from '../LanguageProvider';
import { translations } from '../translations';
import { blogPosts, categories } from '../blogData';
import { Link } from 'react-router-dom';

export const Blog: React.FC = () => {
    const { language } = useLanguage();
    const t = translations[language].blog;
    const [selectedCategory, setSelectedCategory] = useState(categories[language][0]);

    const filteredPosts = selectedCategory === categories[language][0]
        ? blogPosts
        : blogPosts.filter(post => post.category[language] === selectedCategory);

    return (
        <div className="min-h-screen bg-gray-900 pt-24 pb-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {t.title}
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        {t.subtitle}
                    </p>
                </div>

                {/* Category Filter */}
                <div className="mb-12">
                    <h2 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">
                        {t.categories}
                    </h2>
                    <div className="flex flex-wrap gap-3">
                        {categories[language].map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-4 py-2 rounded-lg font-medium transition-all ${selectedCategory === category
                                        ? 'bg-purple-600 text-white'
                                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Blog Posts Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
                        <Link
                            key={post.id}
                            to={`/blog/${post.slug}`}
                            className="group bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-purple-500/20 hover:border-purple-500/40 transition-all transform hover:scale-105"
                        >
                            {/* Image */}
                            <div className="relative h-48 overflow-hidden bg-gray-700">
                                <img
                                    src={post.image}
                                    alt={post.title[language]}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = '/image1.png';
                                    }}
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-purple-600 text-white text-xs font-semibold rounded-full">
                                        {post.category[language]}
                                    </span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                                    <span>{new Date(post.date).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}</span>
                                    <span>•</span>
                                    <span>{post.readTime} min</span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors line-clamp-2">
                                    {post.title[language]}
                                </h3>

                                <p className="text-gray-300 mb-4 line-clamp-3">
                                    {post.excerpt[language]}
                                </p>

                                <div className="flex items-center text-purple-400 font-medium group-hover:text-purple-300">
                                    {t.readMore}
                                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* No posts message */}
                {filteredPosts.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-gray-400 text-lg">
                            {language === 'fr'
                                ? 'Aucun article dans cette catégorie pour le moment.'
                                : 'No articles in this category at the moment.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Blog;
