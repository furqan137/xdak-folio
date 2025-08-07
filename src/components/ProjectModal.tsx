import React from 'react';
import { X, ExternalLink } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  color: string;
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#0E0E17] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <div>
            <h2 className="text-3xl font-bold">{project.title}</h2>
            <p className="text-gray-400 mt-1">Crafting the perfect {project.category.toLowerCase()} experience</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-8 px-6 py-4 border-b border-gray-800">
          <button className="text-white font-semibold border-b-2 border-[#FF9A9E] pb-2">Info</button>
          <button className="text-gray-400 hover:text-white transition-colors">Gallery</button>
          <button className="text-gray-400 hover:text-white transition-colors">Process</button>
          <button className="text-gray-400 hover:text-white transition-colors">Files</button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Project Description */}
          <div className="mb-8">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              For this project, I developed a cohesive brand identity for {project.title}, 
              a modern {project.category.toLowerCase()} focusing on user experience and visual storytelling.
            </p>

            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-gray-800 rounded-full text-sm">Collaborators</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-gray-800 rounded-full text-sm">Visual Designer</span>
              </div>
              <div className="flex items-center space-x-2 text-[#FF9A9E]">
                <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center text-white text-xs font-bold">AI</div>
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">PS</div>
              </div>
            </div>
          </div>

          {/* Project Images */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-800 rounded-lg overflow-hidden aspect-square">
              <img src={project.image} alt="Project showcase 1" className="w-full h-full object-cover" />
            </div>
            <div className="bg-gray-800 rounded-lg overflow-hidden aspect-square">
              <img src="https://images.pexels.com/photos/3184432/pexels-photo-3184432.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Project showcase 2" className="w-full h-full object-cover" />
            </div>
            <div className="bg-gray-800 rounded-lg overflow-hidden aspect-square">
              <img src="https://images.pexels.com/photos/4348401/pexels-photo-4348401.jpeg?auto=compress&cs=tinysrgb&w=400" alt="Project showcase 3" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Gallery Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6">Gallery</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-200 rounded-lg aspect-square flex items-center justify-center">
                <div className="w-20 h-20 bg-gray-300 rounded-full"></div>
              </div>
              <div className="bg-gray-800 rounded-lg aspect-square overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-orange-200 to-yellow-100 flex items-center justify-center">
                  <span className="text-4xl font-bold text-orange-800">artisan</span>
                  <br />
                  <span className="text-4xl font-bold text-orange-800">café</span>
                </div>
              </div>
            </div>
          </div>

          {/* Process Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Process</h3>
            <p className="text-gray-400">
              The design process involved extensive research, wireframing, and iterative testing to ensure 
              the final product met both user needs and business objectives.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-800 flex justify-between items-center">
          <p className="text-gray-400 text-sm">© 2024 Design Project</p>
          <button className="flex items-center space-x-2 text-[#FF9A9E] hover:text-[#A8E6CF] transition-colors">
            <span>View Live Project</span>
            <ExternalLink size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;