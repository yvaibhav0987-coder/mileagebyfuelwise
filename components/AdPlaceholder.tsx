
import React from 'react';

interface AdPlaceholderProps {
    text: string;
    className?: string;
}

export const AdPlaceholder: React.FC<AdPlaceholderProps> = ({ text, className = '' }) => {
    return (
        <div className={`w-full max-w-lg mx-auto bg-brand-gray border-2 border-dashed border-brand-gray-light rounded-lg flex items-center justify-center p-8 ${className}`}>
            <p className="text-gray-500 text-center font-medium">{text}</p>
        </div>
    );
};
