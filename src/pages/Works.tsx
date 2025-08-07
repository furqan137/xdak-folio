import React, { useState } from 'react';
import { Filter, Grid, List, Search, Star, Eye, Heart } from 'lucide-react';

interface Work {
  id: number;
  title: string;
  category: string;
  image: string;
  color: string;
  likes: number;
  views: number;
  featured: boolean;
}

interface WorksProps {
  onProjectSelect: (project: Work) => void;
}

const Works: React.FC<WorksProps> = ({ onProjectSelect }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const filters = ['All', 'Branding', '3D', 'UI', 'Print', 'Motion'];

  const works: Work[] = [
    {
      id: 1,
      title: 'Cosmic Brand Identity',
      category: 'Branding',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-purple-600 to-blue-600',
      likes: 234,
      views: 1520,
      featured: true
    },
    {
      id: 2,
      title: 'Neon Character Design',
      category: '3D',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-pink-500 to-orange-500',
      likes: 189,
      views: 980,
      featured: false
    },
    {
      id: 3,
      title: 'Fintech Mobile App',
      category: 'UI',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-green-500 to-teal-500',
      likes: 312,
      views: 2100,
      featured: true
    },
    {
      id: 4,
      title: 'Abstract 3D Sculpture',
      category: '3D',
      image: 'https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-cyan-500 to-blue-500',
      likes: 156,
      views: 750,
      featured: false
    },
    {
      id: 5,
      title: 'Luxury Logo Collection',
      category: 'Branding',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-yellow-500 to-red-500',
      likes: 278,
      views: 1650,
      featured: true
    },
    {
      id: 6,
      title: 'E-commerce Dashboard',
      category: 'UI',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-indigo-500 to-purple-500',
      likes: 201,
      views: 1200,
      featured: false
    }
  ];

  const filteredWorks = works.filter(work => {
    const matchesFilter = activeFilter === 'All' || work.category === activeFilter;
    const matchesSearch = work.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-20">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-16">
          <h1 className="text-7xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-pink-200 mb-8">
            WORKS
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A curated collection of my finest creative projects and design explorations
          </p>
        </div>

        {/* Controls Section */}
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-12">
          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* View Mode Toggle */}
          <div className="flex bg-white/10 rounded-xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <Grid size={20} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        {/* Works Grid */}
        <div className={`grid gap-8 ${
          viewMode === 'grid' 
            ? 'md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1 max-w-4xl mx-auto'
        }`}>
          {filteredWorks.map((work, index) => (
            <div
              key={work.id}
              onClick={() => onProjectSelect(work)}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 hover:scale-105 ${
                viewMode === 'list' ? 'flex items-center' : ''
              }`}
              style={{
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Featured Badge */}
              {work.featured && (
                <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-yellow-400 to-orange-500 px-3 py-1 rounded-full text-xs font-bold text-white flex items-center space-x-1">
                  <Star size={12} />
                  <span>Featured</span>
                </div>
              )}

              {/* Image Container */}
              <div className={`relative overflow-hidden ${
                viewMode === 'list' ? 'w-48 h-32 flex-shrink-0' : 'aspect-square'
              } rounded-3xl`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${work.color} opacity-90 group-hover:opacity-100 transition-opacity duration-300`}></div>
                <img 
                  src={work.image} 
                  alt={work.title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-white text-center">
                    <Eye className="w-8 h-8 mx-auto mb-2" />
                    <span className="text-sm font-medium">View Project</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`${viewMode === 'list' ? 'flex-1 ml-6' : 'absolute bottom-0 left-0 right-0'} p-6`}>
                <div className={`${viewMode === 'grid' ? 'text-white' : 'text-gray-300'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                      viewMode === 'grid' 
                        ? 'bg-white/20 text-white' 
                        : 'bg-purple-500/20 text-purple-300'
                    }`}>
                      {work.category}
                    </span>
                    {viewMode === 'list' && (
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Heart size={14} />
                          <span>{work.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Eye size={14} />
                          <span>{work.views}</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <h3 className={`font-bold mb-2 ${
                    viewMode === 'grid' ? 'text-xl' : 'text-2xl text-white'
                  }`}>
                    {work.title}
                  </h3>
                  
                  {viewMode === 'grid' && (
                    <div className="flex items-center space-x-4 text-sm text-white/80">
                      <div className="flex items-center space-x-1">
                        <Heart size={14} />
                        <span>{work.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye size={14} />
                        <span>{work.views}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More Section */}
        <div className="text-center mt-16">
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-12 py-4 rounded-2xl text-white font-bold text-lg transition-all duration-300 hover:scale-105 shadow-2xl">
            Load More Projects
          </button>
        </div>
      </div>
    </div>
  );
};

export default Works;