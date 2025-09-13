import React from 'react';
import { Save, Play, Download, Settings, User } from 'lucide-react';
import { useProject } from '../context/ProjectContext';

const Header = () => {
  const { currentProject } = useProject();

  return (
    <header className="h-16 bg-surface border-b border-gray-200 flex items-center justify-between px-6 shadow-card">
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm"></div>
          </div>
          <h1 className="text-xl font-bold text-foreground">Logic Weaver</h1>
        </div>
        <div className="h-6 w-px bg-gray-300"></div>
        <h2 className="text-lg font-medium text-foreground">{currentProject.projectName}</h2>
      </div>

      <div className="flex items-center space-x-3">
        <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors">
          <Save className="w-4 h-4" />
          <span className="text-sm font-medium">Save</span>
        </button>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-md transition-colors">
          <Play className="w-4 h-4" />
          <span className="text-sm font-medium">Test</span>
        </button>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-accent hover:bg-orange-600 text-white rounded-md transition-colors">
          <Download className="w-4 h-4" />
          <span className="text-sm font-medium">Deploy</span>
        </button>

        <div className="h-6 w-px bg-gray-300"></div>
        
        <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
          <Settings className="w-5 h-5 text-muted" />
        </button>
        
        <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
          <User className="w-5 h-5 text-muted" />
        </button>
      </div>
    </header>
  );
};

export default Header;