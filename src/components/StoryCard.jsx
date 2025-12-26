import { Code, ExternalLink, Github, Linkedin } from 'lucide-react';

import Link from 'next/link';
import React from 'react';

const StoryCard = ({ story }) => {
  return (
    <div>
      <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-100">
        {/* Header Section */}
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <img
              src={story.image}
              alt={story.name}
              className="w-16 h-16 rounded-full object-cover border-4 border-teal-100"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
              <Code className="w-3 h-3 text-white" />
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-800">{story.name}</h3>
            <p className="text-teal-600 font-medium">{story.designation}</p>
            <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
              <span className="font-medium">{story.company}</span>
              <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
              <span>{story.experience} experience</span>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {story.skills.map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-medium rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Story/About Section */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">Journey</h4>
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
            {story.story}
          </p>
          <Link
            href={`stories/${story.id}`}
            className="text-teal-600 text-sm font-medium mt-2 hover:text-teal-700 flex items-center gap-1"
          >
            Read more
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <div className="text-xs text-gray-500">
            <span className="font-medium text-gray-700">Current Focus:</span>
            <span className="ml-1">{story.about.split('.')[0]}.</span>
          </div>

          <div className="flex gap-3">
            <button className="p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
              <Github className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              <Linkedin className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoryCard;
