import React from 'react';
import { Handle, Position } from 'reactflow';
import { 
  Play, 
  Square, 
  Variable, 
  GitBranch, 
  Database, 
  Code 
} from 'lucide-react';

const CustomNode = ({ data, selected }) => {
  const getNodeIcon = (type) => {
    switch (type) {
      case 'start': return Play;
      case 'end': return Square;
      case 'variable': return Variable;
      case 'logic': return GitBranch;
      case 'action': return Database;
      case 'code': return Code;
      default: return Square;
    }
  };

  const getNodeColor = (type) => {
    switch (type) {
      case 'start': return 'bg-green-500';
      case 'end': return 'bg-red-500';
      case 'variable': return 'bg-gray-500';
      case 'logic': return 'bg-yellow-500';
      case 'action': return 'bg-blue-500';
      case 'code': return 'bg-purple-500';
      default: return 'bg-gray-400';
    }
  };

  const Icon = getNodeIcon(data.type);
  const colorClass = getNodeColor(data.type);

  return (
    <div className={`px-4 py-3 bg-white border-2 rounded-lg shadow-sm min-w-[150px] transition-all ${
      selected ? 'border-primary shadow-md' : 'border-gray-200'
    }`}>
      {data.type !== 'start' && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-3 h-3 !bg-primary border-2 border-white"
        />
      )}
      
      <div className="flex items-center space-x-3">
        <div className={`w-8 h-8 ${colorClass} rounded-md flex items-center justify-center flex-shrink-0`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-medium text-foreground text-sm truncate">
            {data.label}
          </div>
          {data.config && Object.keys(data.config).length > 0 && (
            <div className="text-xs text-muted mt-1">
              {data.type === 'variable' && data.config.name && (
                <span>{data.config.name} ({data.config.type})</span>
              )}
              {data.type === 'logic' && data.config.condition && (
                <span>{data.config.condition} {data.config.operator} {data.config.value}</span>
              )}
              {data.type === 'action' && data.config.action && (
                <span>{data.config.action} {data.config.model}</span>
              )}
              {data.type === 'code' && data.config.language && (
                <span>{data.config.language} code</span>
              )}
            </div>
          )}
        </div>
      </div>

      {data.type !== 'end' && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="w-3 h-3 !bg-primary border-2 border-white"
        />
      )}
    </div>
  );
};

export default CustomNode;