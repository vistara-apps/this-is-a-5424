import React from 'react';
import { 
  Play, 
  Square, 
  GitBranch, 
  Database, 
  Code, 
  Variable,
  ChevronLeft,
  ChevronRight,
  Plus
} from 'lucide-react';

const NodePalette = ({ isOpen, onToggle, onAddNode }) => {
  const nodeTypes = [
    { 
      type: 'start', 
      label: 'Start', 
      icon: Play, 
      color: 'bg-green-500',
      description: 'Flow entry point' 
    },
    { 
      type: 'end', 
      label: 'End', 
      icon: Square, 
      color: 'bg-red-500',
      description: 'Flow exit point' 
    },
    { 
      type: 'variable', 
      label: 'Variable', 
      icon: Variable, 
      color: 'bg-gray-500',
      description: 'Store and manipulate data' 
    },
    { 
      type: 'logic', 
      label: 'Logic', 
      icon: GitBranch, 
      color: 'bg-yellow-500',
      description: 'Conditional branching' 
    },
    { 
      type: 'action', 
      label: 'Action', 
      icon: Database, 
      color: 'bg-blue-500',
      description: 'Database operations' 
    },
    { 
      type: 'code', 
      label: 'Custom Code', 
      icon: Code, 
      color: 'bg-purple-500',
      description: 'Python code block' 
    },
  ];

  const handleDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className={`fixed left-0 top-16 bottom-0 bg-surface border-r border-gray-200 shadow-card transition-all duration-300 z-20 ${
      isOpen ? 'w-80' : 'w-16'
    }`}>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          {isOpen && (
            <h3 className="font-semibold text-foreground">Node Palette</h3>
          )}
          <button
            onClick={onToggle}
            className="p-1 hover:bg-gray-100 rounded-md transition-colors"
          >
            {isOpen ? (
              <ChevronLeft className="w-4 h-4 text-muted" />
            ) : (
              <ChevronRight className="w-4 h-4 text-muted" />
            )}
          </button>
        </div>

        <div className="flex-1 p-4 space-y-3">
          {nodeTypes.map((nodeType) => {
            const Icon = nodeType.icon;
            
            return (
              <div
                key={nodeType.type}
                className={`group cursor-pointer p-3 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-all duration-200 ${
                  isOpen ? '' : 'flex justify-center'
                }`}
                draggable
                onDragStart={(e) => handleDragStart(e, nodeType.type)}
                onClick={() => onAddNode(nodeType.type)}
                title={!isOpen ? nodeType.label : ''}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 ${nodeType.color} rounded-md flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  {isOpen && (
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {nodeType.label}
                      </div>
                      <div className="text-xs text-muted mt-1">
                        {nodeType.description}
                      </div>
                    </div>
                  )}
                  {isOpen && (
                    <Plus className="w-4 h-4 text-muted group-hover:text-primary transition-colors" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {isOpen && (
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <div className="text-xs text-muted">
              <p className="mb-2">💡 <strong>Tip:</strong> Drag nodes onto the canvas or click to add them.</p>
              <p>Connect nodes by dragging from output to input handles.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NodePalette;