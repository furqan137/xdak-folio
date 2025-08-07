import React, { useState } from 'react';
import { Menu, X, Cat } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  navigateToPage: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, navigateToPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'HOME' },
    { id: 'works', label: 'WORKS' },
    { id: 'playground', label: 'PLAYGROUND' },
    { id: 'about', label: 'ABOUT' },
    { id: 'contact', label: 'CONTACT' }
  ];

  const handleNavClick = (pageId: string) => {
    navigateToPage(pageId);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-[#0E0E17]/90 backdrop-blur-md z-50 border-b border-gray-800/50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Cat className="w-8 h-8 text-[#FF9A9E]" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#A8E6CF] rounded-full"></div>
            </div>
            <span className="text-xl font-bold">DS</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative text-sm font-medium transition-all duration-300 hover:text-[#FF6B9D] ${
                  currentPage === item.id ? 'text-[#FF6B9D] font-bold' : 'text-gray-300'
                }`}
              >
                {item.label}
                {currentPage === item.id && (
                  <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#FF6B9D] rounded-full animate-pulse"></div>
                )}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-[#FF6B9D] transition-colors"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-[#0E0E17]/95 backdrop-blur-md border-b border-gray-800/50">
            <div className="px-6 py-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`block w-full text-left text-sm font-medium transition-colors ${
                    currentPage === item.id ? 'text-[#FF6B9D] font-bold' : 'text-gray-300 hover:text-[#FF6B9D]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;