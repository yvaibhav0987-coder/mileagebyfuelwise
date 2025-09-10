
import React, { useState } from 'react';
import { Header } from './components/Header';
import { Calculator } from './components/Calculator';
import { Guide } from './components/Guide';
import { CompareTool } from './components/CompareTool';
import { BlogGenerator } from './components/BlogGenerator';
import { Footer } from './components/Footer';
import { AdPlaceholder } from './components/AdPlaceholder';

export type View = 'calculator' | 'guide' | 'compare' | 'blog';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('calculator');

  const renderView = () => {
    switch (currentView) {
      case 'guide':
        return <Guide />;
      case 'compare':
        return <CompareTool />;
      case 'blog':
        return <BlogGenerator />;
      case 'calculator':
      default:
        return <Calculator />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        {renderView()}
        <AdPlaceholder text="Responsive In-Feed Ad (300x250)" className="mt-12" />
      </main>
      <Footer />
    </div>
  );
};

export default App;
