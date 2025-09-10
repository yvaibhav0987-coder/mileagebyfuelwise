import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

// The API key is stored in an environment variable for security.
// The build environment (e.g., Netlify, Vercel) needs to have this variable set.
// For local development, you might use a .env.local file.
// IMPORTANT: Do NOT hardcode the API key in the code.

export const BlogGenerator: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [blogContent, setBlogContent] = useState('');
    const [error, setError] = useState('');
    const [topic, setTopic] = useState('improving car mileage');
    
    const handleGenerate = async () => {
        // FIX: Use process.env.API_KEY directly as per Gemini API guidelines.
        if (!process.env.API_KEY) {
            setError("API key is not configured. Please set the API_KEY environment variable.");
            return;
        }
        
        setIsLoading(true);
        setError('');
        setBlogContent('');

        try {
            // FIX: Use process.env.API_KEY directly as per Gemini API guidelines.
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Write a short, engaging blog snippet (around 100 words) for a mileage calculator website. The topic is: "${topic}". Use a friendly and informative tone. Include a catchy title.`,
            });

            setBlogContent(response.text);

        } catch (err) {
            console.error(err);
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Failed to generate content. Please try again. Error: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="animate-fade-in-up">
            <h2 className="text-3xl font-bold text-center">AI-Powered Content Generation</h2>
            <p className="text-gray-400 mt-2 text-center max-w-2xl mx-auto">
                This tool uses the Gemini API to automatically generate SEO-friendly blog snippets on trending automotive topics to boost organic traffic.
            </p>
            <div className="mt-10 max-w-2xl mx-auto p-8 bg-brand-gray-dark rounded-xl shadow-2xl border border-brand-gray-light">
                <div>
                    <label htmlFor="topic" className="block text-sm font-medium text-gray-300">Blog Topic</label>
                    <input
                        type="text"
                        id="topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="e.g., benefits of electric vehicles"
                        className="mt-1 block w-full bg-brand-gray rounded-md border-brand-gray-light shadow-sm focus:border-brand-blue focus:ring focus:ring-brand-blue focus:ring-opacity-50 text-white p-3 transition"
                    />
                </div>
                <button
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="mt-6 w-full bg-brand-blue text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-gray-dark focus:ring-brand-blue transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Generating...' : 'Generate Blog Snippet'}
                </button>
                
                {isLoading && (
                    <div className="mt-6 text-center">
                        <div className="animate-pulse-subtle text-gray-400">Communicating with the generative AI...</div>
                    </div>
                )}
                
                {error && (
                    <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg">
                        <p className="font-bold">Error</p>
                        <p>{error}</p>
                    </div>
                )}
                
                {blogContent && (
                    <div className="mt-6 p-6 bg-brand-gray rounded-lg border border-brand-gray-light prose prose-invert max-w-none">
                        {blogContent.split('\n').map((paragraph, index) => {
                            if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                                // FIX: Replaced 'replaceAll' with 'replace' using a global regex for broader compatibility.
                                return <h3 key={index} className="!mb-2 !text-white">{paragraph.replace(/\*\*/g, '')}</h3>
                            }
                            return <p key={index}>{paragraph}</p>
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};