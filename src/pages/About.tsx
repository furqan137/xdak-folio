import React from 'react';
import { Award, Coffee, Heart, Users, Zap, Target, Lightbulb, Rocket } from 'lucide-react';

const About: React.FC = () => {
  const skills = [
    { name: 'Creative Direction', level: 95, color: 'from-pink-500 to-rose-500' },
    { name: 'Brand Identity', level: 90, color: 'from-purple-500 to-indigo-500' },
    { name: 'UI/UX Design', level: 88, color: 'from-blue-500 to-cyan-500' },
    { name: '3D Modeling', level: 85, color: 'from-green-500 to-emerald-500' },
    { name: 'Motion Graphics', level: 82, color: 'from-yellow-500 to-orange-500' },
    { name: 'Typography', level: 92, color: 'from-red-500 to-pink-500' }
  ];

  const achievements = [
    { icon: Award, number: '50+', label: 'Projects Completed' },
    { icon: Users, number: '30+', label: 'Happy Clients' },
    { icon: Coffee, number: '1000+', label: 'Cups of Coffee' },
    { icon: Heart, number: '5', label: 'Years Experience' }
  ];

  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Constantly pushing creative boundaries and exploring new design territories'
    },
    {
      icon: Target,
      title: 'Precision',
      description: 'Every pixel matters. Attention to detail in every aspect of design'
    },
    {
      icon: Zap,
      title: 'Impact',
      description: 'Creating designs that not only look great but drive real results'
    },
    {
      icon: Rocket,
      title: 'Growth',
      description: 'Committed to continuous learning and evolving with design trends'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 pt-20">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h1 className="text-6xl lg:text-8xl font-black text-gray-900 mb-8">
              ABOUT
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-cyan-600">
                ME
              </span>
            </h1>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                I'm a passionate <span className="font-bold text-emerald-600">Creative Director</span> and 
                <span className="font-bold text-cyan-600"> Visual Designer</span> with over 5 years of experience 
                crafting memorable brand experiences and digital solutions.
              </p>
              <p>
                My journey began with a simple love for visual storytelling, which has evolved into a comprehensive 
                approach to design that combines <span className="font-bold text-emerald-600">strategic thinking</span> with 
                <span className="font-bold text-cyan-600"> creative execution</span>.
              </p>
              <p>
                I believe great design should not only be beautiful but also functional, accessible, and meaningful. 
                Every project is an opportunity to create something that resonates with people and drives positive change.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 bg-white rounded-3xl p-8 shadow-2xl">
              <img 
                src="https://images.pexels.com/photos/3184454/pexels-photo-3184454.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Workspace" 
                className="w-full h-80 object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-full h-full bg-gradient-to-br from-emerald-200 to-cyan-200 rounded-3xl"></div>
          </div>
        </div>

        {/* Achievements */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {achievements.map((achievement, index) => {
            const IconComponent = achievement.icon;
            return (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-4xl font-black text-gray-900 mb-2">{achievement.number}</h3>
                <p className="text-gray-600 font-medium">{achievement.label}</p>
              </div>
            );
          })}
        </div>

        {/* Skills Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Skills & Expertise</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{skill.name}</h3>
                  <span className="text-lg font-bold text-gray-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className={`h-3 bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">My Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Experience Journey</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 to-cyan-500"></div>
              
              <div className="space-y-12">
                <div className="relative flex items-start">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    2024
                  </div>
                  <div className="ml-8 bg-white rounded-2xl p-6 shadow-lg flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Senior Creative Director</h3>
                    <p className="text-emerald-600 font-semibold mb-3">Freelance & Agency Work</p>
                    <p className="text-gray-600">Leading creative teams and developing comprehensive brand strategies for Fortune 500 companies and innovative startups.</p>
                  </div>
                </div>

                <div className="relative flex items-start">
                  <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    2022
                  </div>
                  <div className="ml-8 bg-white rounded-2xl p-6 shadow-lg flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Lead Visual Designer</h3>
                    <p className="text-cyan-600 font-semibold mb-3">Creative Studio</p>
                    <p className="text-gray-600">Spearheaded major rebranding projects and developed design systems for digital products used by millions of users.</p>
                  </div>
                </div>

                <div className="relative flex items-start">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    2020
                  </div>
                  <div className="ml-8 bg-white rounded-2xl p-6 shadow-lg flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">UI/UX Designer</h3>
                    <p className="text-blue-600 font-semibold mb-3">Tech Startup</p>
                    <p className="text-gray-600">Designed user-centered interfaces and conducted user research to improve product usability and engagement metrics.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-3xl p-12 text-white">
          <h2 className="text-4xl font-bold mb-6">Let's Create Something Amazing Together</h2>
          <p className="text-xl mb-8 opacity-90">Ready to bring your vision to life? I'd love to hear about your project.</p>
          <button className="bg-white text-gray-900 px-12 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-2xl">
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;