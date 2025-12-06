import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../LanguageProvider';
import { blogPosts } from '../blogData';
import ReactMarkdown from 'react-markdown';

export const BlogPost: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const { language } = useLanguage();

    const post = blogPosts.find(p => p.slug === slug);

    if (!post) {
        return (
            <div className="min-h-screen bg-gray-900 pt-24 pb-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">
                        {language === 'fr' ? 'Article non trouvé' : 'Post not found'}
                    </h1>
                    <Link to="/blog" className="text-purple-400 hover:text-purple-300">
                        {language === 'fr' ? 'Retour au blog' : 'Back to blog'}
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-900 pt-24 pb-16">
            <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back button */}
                <Link
                    to="/blog"
                    className="inline-flex items-center text-purple-400 hover:text-purple-300 mb-8 group"
                >
                    <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    {language === 'fr' ? 'Retour au blog' : 'Back to blog'}
                </Link>

                {/* Header */}
                <header className="mb-8">
                    <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                        <span className="px-3 py-1 bg-purple-600 text-white rounded-full">
                            {post.category[language]}
                        </span>
                        <span>{new Date(post.date).toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}</span>
                        <span>•</span>
                        <span>{post.readTime} min {language === 'fr' ? 'de lecture' : 'read'}</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        {post.title[language]}
                    </h1>

                    <p className="text-xl text-gray-400">
                        {post.excerpt[language]}
                    </p>

                    <div className="flex items-center gap-3 mt-6 text-gray-400">
                        <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                            ED
                        </div>
                        <div>
                            <p className="font-medium text-white">{post.author}</p>
                        </div>
                    </div>
                </header>

                {/* Featured Image */}
                <div className="mb-12 rounded-2xl overflow-hidden">
                    <img
                        src={post.image}
                        alt={post.title[language]}
                        className="w-full h-auto"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = '/image1.png';
                        }}
                    />
                </div>

                {/* Content */}
                <div className="prose prose-invert prose-lg max-w-none">
                    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-purple-500/20">
                        <ReactMarkdown
                            components={{
                                h1: ({ node, ...props }) => <h1 className="text-3xl font-bold text-white mb-4 mt-8" {...props} />,
                                h2: ({ node, ...props }) => <h2 className="text-2xl font-bold text-purple-400 mb-4 mt-8" {...props} />,
                                h3: ({ node, ...props }) => <h3 className="text-xl font-bold text-white mb-3 mt-6" {...props} />,
                                p: ({ node, ...props }) => <p className="text-gray-300 leading-relaxed mb-4" {...props} />,
                                ul: ({ node, ...props }) => <ul className="list-disc list-inside text-gray-300 mb-4 space-y-2" {...props} />,
                                ol: ({ node, ...props }) => <ol className="list-decimal list-inside text-gray-300 mb-4 space-y-2" {...props} />,
                                strong: ({ node, ...props }) => <strong className="text-white font-bold" {...props} />,
                                a: ({ node, ...props }) => <a className="text-purple-400 hover:text-purple-300 underline" {...props} />,
                                code: ({ node, ...props }) => <code className="bg-gray-700 px-2 py-1 rounded text-purple-300" {...props} />,
                                pre: ({ node, ...props }) => <pre className="bg-gray-700 p-4 rounded-lg overflow-x-auto mb-4" {...props} />,
                                blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-purple-500 pl-4 italic text-gray-400 my-4" {...props} />,
                            }}
                        >
                            {post.content[language]}
                        </ReactMarkdown>
                    </div>
                </div>

                {/* Tags */}
                <div className="mt-12 pt-8 border-t border-gray-700">
                    <h3 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wider">
                        Tags
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Share */}
                <div className="mt-8 p-6 bg-purple-900/20 rounded-lg border border-purple-500/30">
                    <p className="text-white font-semibold mb-4">
                        {language === 'fr' ? 'Partagez cet article' : 'Share this article'}
                    </p>
                    <div className="flex gap-4">
                        <a
                            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title[language])}&url=${encodeURIComponent(window.location.href)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                        >
                            Twitter
                        </a>
                        <a
                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
                        >
                            Facebook
                        </a>
                        <a
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            LinkedIn
                        </a>
                    </div>
                </div>
            </article>
        </div>
    );
};

export default BlogPost;
