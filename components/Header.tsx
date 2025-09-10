
import React from 'react';
import type { View } from '../App';

interface HeaderProps {
    currentView: View;
    setCurrentView: (view: View) => void;
}

const NavLink: React.FC<{
    isActive: boolean;
    onClick: () => void;
    children: React.ReactNode;
}> = ({ isActive, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
            isActive
                ? 'bg-brand-blue text-white'
                : 'text-gray-300 hover:bg-brand-gray-light hover:text-white'
        }`}
    >
        {children}
    </button>
);

export const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
    return (
        <header className="bg-brand-gray-dark/50 backdrop-blur-sm sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-2">
                        <svg className="h-8 w-8 text-brand-blue" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        <span className="text-xl font-bold text-white">FuelWise</span>
                    </div>
                    <nav className="flex items-center space-x-2">
                        <NavLink isActive={currentView === 'calculator'} onClick={() => setCurrentView('calculator')}>Calculator</NavLink>
                        <NavLink isActive={currentView === 'guide'} onClick={() => setCurrentView('guide')}>Guide</NavLink>
                        <NavLink isActive={currentView === 'compare'} onClick={() => setCurrentView('compare')}>Compare</NavLink>
                        <NavLink isActive={currentView === 'blog'} onClick={() => setCurrentView('blog')}>AI Blog</NavLink>
                    </nav>
                </div>
            </div>
        </header>
    );
};
