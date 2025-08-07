import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import ProjectModal from './components/ProjectModal';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);

  const navigateToPage = (page: string) => {
    setCurrentPage(page);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home navigateToPage={navigateToPage} />;
      case 'works':
        const Works = React.lazy(() => import('./pages/Works'));
        return <React.Suspense fallback={<div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-white">Loading...</div></div>}><Works onProjectSelect={setSelectedProject} /></React.Suspense>;
      case 'playground':
        const Playground = React.lazy(() => import('./pages/Playground'));
        return <React.Suspense fallback={<div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-white">Loading...</div></div>}><Playground /></React.Suspense>;
      case 'about':
        const About = React.lazy(() => import('./pages/About'));
        return <React.Suspense fallback={<div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-white">Loading...</div></div>}><About /></React.Suspense>;
      case 'contact':
        const Contact = React.lazy(() => import('./pages/Contact'));
        return <React.Suspense fallback={<div className="min-h-screen bg-gray-900 flex items-center justify-center"><div className="text-white">Loading...</div></div>}><Contact /></React.Suspense>;
      default:
        return <Home navigateToPage={navigateToPage} />;
    }
  };

  return (
    <div className="text-white min-h-screen">
      <Navigation 
        currentPage={currentPage} 
        navigateToPage={navigateToPage}
      />
      
      <main>
        {renderCurrentPage()}
      </main>

      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </div>
  );
}

export default App;