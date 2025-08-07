import React, { useState } from 'react';
import { Play, Palette, MousePointer, Sparkles, Zap, Heart, Star, Code, Brush, Camera } from 'lucide-react';

const Playground: React.FC = () => {
  const [activeTab, setActiveTab] = useState('info');
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const tabs = [
    { id: 'info', label: 'info', icon: Sparkles },
    { id: 'logos', label: 'logos', icon: Star },
    { id: 'merch', label: 'merch', icon: Heart },
    { id: 'other', label: 'other', icon: Zap }
  ];

  const playgroundItems = {
    info: [
      {
        id: 1,
        title: 'Creative Experiments',
        subtitle: 'Pushing boundaries',
        description: 'Exploring new design territories and innovative concepts',
        color: 'from-purple-500 via-pink-500 to-red-500',
        icon: Brush,
        tags: ['Experimental', 'Creative']
      },
      {
        id: 2,
        title: 'Interactive Prototypes',
        subtitle: 'User experience',
        description: 'Building engaging interfaces with smooth animations',
        color: 'from-blue-500 via-cyan-500 to-teal-500',
        icon: MousePointer,
        tags: ['Interactive', 'UX']
      },
      {
        id: 3,
        title: 'Visual Storytelling',
        subtitle: 'Narrative design',
        description: 'Crafting compelling stories through visual elements',
        color: 'from-orange-500 via-yellow-500 to-green-500',
        icon: Camera,
        tags: ['Storytelling', 'Visual']
      }
    ],
    logos: [
      {
        id: 4,
        title: 'Brand Identity',
        subtitle: 'Logo design',
        description: 'Creating memorable brand marks and visual identities',
        color: 'from-indigo-500 via-purple-500 to-pink-500',
        icon: Star,
        tags: ['Branding', 'Identity']
      },
      {
        id: 5,
        title: 'Typography',
        subtitle: 'Custom lettering',
        description: 'Designing unique typefaces and lettering systems',
        color: 'from-green-500 via-blue-500 to-purple-500',
        icon: Code,
        tags: ['Typography', 'Custom']
      },
      {
        id: 6,
        title: 'Icon Systems',
        subtitle: 'Iconography',
        description: 'Developing cohesive icon families and symbol sets',
        color: 'from-pink-500 via-red-500 to-orange-500',
        icon: Sparkles,
        tags: ['Icons', 'Systems']
      }
    ],
    merch: [
      {
        id: 7,
        title: 'Apparel Design',
        subtitle: 'Wearable art',
        description: 'Creating designs for t-shirts, hoodies, and accessories',
        color: 'from-cyan-500 via-blue-500 to-indigo-500',
        icon: Heart,
        tags: ['Fashion', 'Apparel']
      },
      {
        id: 8,
        title: 'Print Materials',
        subtitle: 'Physical design',
        description: 'Designing posters, stickers, and promotional materials',
        color: 'from-yellow-500 via-orange-500 to-red-500',
        icon: Palette,
        tags: ['Print', 'Materials']
      },
      {
        id: 9,
        title: 'Packaging',
        subtitle: 'Product design',
        description: 'Creating attractive and functional packaging solutions',
        color: 'from-teal-500 via-green-500 to-lime-500',
        icon: Brush,
        tags: ['Packaging', 'Product']
      }
    ],
    other: [
      {
        id: 10,
        title: 'Motion Graphics',
        subtitle: 'Animation',
        description: 'Bringing designs to life with smooth animations',
        color: 'from-purple-600 via-pink-600 to-red-600',
        icon: Play,
        tags: ['Motion', 'Animation']
      },
      {
        id: 11,
        title: 'Web Experiments',
        subtitle: 'Digital playground',
        description: 'Testing new web technologies and interactions',
        color: 'from-blue-600 via-cyan-600 to-teal-600',
        icon: Code,
        tags: ['Web', 'Tech']
      },
      {
        id: 12,
        title: 'Art Direction',
        subtitle: 'Creative vision',
        description: 'Guiding visual concepts and creative strategies',
        color: 'from-orange-600 via-yellow-600 to-green-600',
        icon: Camera,
        tags: ['Direction', 'Strategy']
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] via-[#764ba2] to-[#f093fb] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-pink-300/20 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-cyan-300/15 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-yellow-300/20 rounded-full blur-xl animate-bounce"></div>
      </div>

      <div className="relative z-10 pt-24 pb-16">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto px-6 mb-16">
          <div className="text-center">
            <div className="inline-block mb-8">
              <h1 className="text-7xl lg:text-9xl font-black text-white mb-4 tracking-tight">
                PLAYGROUND
              </h1>
              <div className="h-2 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 rounded-full transform -skew-x-12"></div>
            </div>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Where creativity meets experimentation. Explore my latest projects, experiments, and creative endeavors.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20">
              <div className="flex space-x-2">
                {tabs.map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center space-x-3 ${
                        activeTab === tab.id
                          ? 'bg-white text-gray-900 shadow-lg transform scale-105'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <IconComponent size={20} />
                      <span>{tab.label}</span>
                      {activeTab === tab.id && (
                        <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gradient-to-r from-pink-400 to-cyan-400 rounded-full"></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {playgroundItems[activeTab as keyof typeof playgroundItems].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredCard(item.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 transform ${
                    hoveredCard === item.id ? 'scale-105 -rotate-1' : 'hover:scale-102'
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  {/* Card Background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-90 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  
                  {/* Animated Border */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-white/30 via-transparent to-white/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 p-8 h-80 flex flex-col justify-between">
                    {/* Top Section */}
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className={`w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transition-transform duration-300 ${
                          hoveredCard === item.id ? 'scale-110 rotate-12' : ''
                        }`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div className={`transition-transform duration-300 ${
                          hoveredCard === item.id ? 'translate-x-2 -translate-y-2' : ''
                        }`}>
                          <Sparkles className="w-6 h-6 text-white/60" />
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-yellow-100 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-white/80 text-sm font-medium mb-4 uppercase tracking-wider">
                        {item.subtitle}
                      </p>
                      <p className="text-white/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* Bottom Section */}
                    <div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.tags.map((tag, tagIndex) => (
                          <span
                            key={tagIndex}
                            className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium text-white border border-white/30"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      <div className={`flex items-center text-white/80 transition-transform duration-300 ${
                        hoveredCard === item.id ? 'translate-x-2' : ''
                      }`}>
                        <span className="text-sm font-medium">Explore Project</span>
                        <div className={`ml-2 transition-transform duration-300 ${
                          hoveredCard === item.id ? 'translate-x-2' : ''
                        }`}>
                          →
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hover Effects */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl`}></div>
                  
                  {/* Animated Particles */}
                  {hoveredCard === item.id && (
                    <>
                      <div className="absolute top-4 right-4 w-2 h-2 bg-white rounded-full animate-ping"></div>
                      <div className="absolute bottom-8 left-8 w-1 h-1 bg-yellow-300 rounded-full animate-pulse"></div>
                      <div className="absolute top-1/2 left-4 w-1.5 h-1.5 bg-cyan-300 rounded-full animate-bounce"></div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA Section */}
        <div className="max-w-4xl mx-auto px-6 mt-20 text-center">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-xl text-white/80 mb-8 leading-relaxed">
              Let's collaborate and bring your creative vision to life with innovative design solutions.
            </p>
            <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 px-12 py-4 rounded-2xl text-white font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-2xl hover:shadow-pink-500/25">
              Start a Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Playground;