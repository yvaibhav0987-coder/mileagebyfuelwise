
import React from 'react';

export const Footer: React.FC = () => {
    return (
        <footer className="bg-brand-gray-dark border-t border-brand-gray-light">
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>&copy; {new Date().getFullYear()} FuelWise. All Rights Reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Affiliate Disclosure</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
