import React from 'react';
import { 
  Workflow, 
  Database, 
  Globe, 
  Cloud, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Folder
} from 'lucide-react';

const Sidebar = ({ activeView, setActiveView, collapsed, setCollapsed }) => {
  const menuItems = [
    { id: 'flows', label: 'Logic Flows', icon: Workflow },
    { id: 'data-models', label: 'Data Models', icon: Database },
    { id: 'api-endpoints', label: 'API Endpoints', icon: Globe },
    { id: 'deployment', label: 'Deployment', icon: Cloud },
  ];

  return (
    <aside className={`fixed left-0 top-16 bottom-0 bg-surface border-r border-gray-200 shadow-card transition-all duration-300 z-10 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {!collapsed && (
            <div className="flex items-center space-x-2">
              <Folder className="w-5 h-5 text-muted" />
              <span className="font-medium text-foreground">Project</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1 hover:bg-gray-100 rounded-md transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4 text-muted" />
            ) : (
              <ChevronLeft className="w-4 h-4 text-muted" />
            )}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors ${
                  isActive 
                    ? 'bg-primary text-white' 
                    : 'text-muted hover:text-foreground hover:bg-gray-100'
                }`}
                title={collapsed ? item.label : ''}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!collapsed && (
                  <span className="font-medium">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {!collapsed && (
          <div className="p-4 border-t border-gray-200">
            <button className="w-full flex items-center space-x-3 px-3 py-2 text-muted hover:text-foreground hover:bg-gray-100 rounded-md transition-colors">
              <Plus className="w-5 h-5" />
              <span className="font-medium">New Flow</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;