import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HomeProps {
  navigateToPage: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ navigateToPage }) => {
  const featuredWorks = [
    {
      id: 1,
      title: 'Portfolio',
      category: 'Web Design',
      image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 2,
      title: 'Branding',
      category: 'Visual Identity',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 3,
      title: 'Illustration',
      category: 'Digital Art',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=400',
      color: 'from-pink-400 to-orange-300'
    }
  ];

  return (
    <section id="home" className="min-h-screen pt-20 bg-gradient-to-br from-[#0E0E17] via-[#1A1A2E] to-[#16213E]">
      {/* Featured Works */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-extrabold mb-12 text-center bg-gradient-to-r from-[#FF9A9E] to-[#A8E6CF] bg-clip-text text-transparent drop-shadow-lg">
          Featured Works
        </h2>
        <div className="grid md:grid-cols-3 gap-10 mb-16">
          {featuredWorks.map((work) => (
            <div 
              key={work.id}
              className="group relative overflow-hidden rounded-3xl shadow-2xl bg-gradient-to-br from-gray-800 to-gray-900 hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${work.color} opacity-30 group-hover:opacity-50 transition-opacity`}></div>
              <div className="p-8 relative z-10">
                <div className="w-full h-56 bg-gray-700 rounded-xl mb-6 overflow-hidden shadow-lg">
                  <img src={work.image} alt={work.title} className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white drop-shadow">{work.title}</h3>
                <p className="text-gray-300">{work.category}</p>
              </div>
              <div className="absolute bottom-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => navigateToPage('works')}
                  className="bg-[#FF6B9D] hover:bg-[#4ECDC4] text-white px-4 py-2 rounded-full flex items-center space-x-2 shadow-lg"
                >
                  <span>View</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* About Teaser */}
        <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-2xl p-12 mb-12 shadow-xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-white">About Teaser</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-6">
                Passionate about lending creativity with function, I've been crafting unique digital experiences for over six years.
              </p>
              <button
                onClick={() => navigateToPage('about')}
                className="text-[#FF6B9D] font-semibold hover:text-[#4ECDC4] transition-colors flex items-center space-x-2"
              >
                <span>Read more</span>
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="flex justify-center">
              <div className="w-64 h-64 bg-gradient-to-br from-[#FF6B9D]/10 to-[#4ECDC4]/10 rounded-full flex items-center justify-center">
                <div className="w-48 h-48 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center text-6xl">
                  ✨
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <button
            onClick={() => navigateToPage('works')}
            className="border-2 border-gray-600 hover:border-[#FF6B9D] px-12 py-4 rounded-full text-lg font-semibold hover:bg-[#FF6B9D]/10 transition-all duration-300"
          >
            View All Work
          </button>
        </div>
      </div>
    </section>
  );
};

export default Home;