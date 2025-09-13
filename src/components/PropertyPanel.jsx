import React from 'react';
import { X, Settings, Code2, Database, GitBranch } from 'lucide-react';

const PropertyPanel = ({ node, onUpdateNode }) => {
  if (!node) {
    return (
      <div className="w-80 bg-surface border-l border-gray-200 shadow-card p-6">
        <div className="text-center text-muted">
          <Settings className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>Select a node to edit its properties</p>
        </div>
      </div>
    );
  }

  const getNodeIcon = (type) => {
    switch (type) {
      case 'code': return Code2;
      case 'action': return Database;
      case 'logic': return GitBranch;
      default: return Settings;
    }
  };

  const Icon = getNodeIcon(node.data.type);

  const handleConfigChange = (key, value) => {
    onUpdateNode(node.id, {
      config: { ...node.data.config, [key]: value }
    });
  };

  const handleLabelChange = (value) => {
    onUpdateNode(node.id, { label: value });
  };

  const renderConfigFields = () => {
    const { config, type } = node.data;

    switch (type) {
      case 'variable':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Variable Name
              </label>
              <input
                type="text"
                value={config.name || ''}
                onChange={(e) => handleConfigChange('name', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="my_variable"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Type
              </label>
              <select
                value={config.type || 'string'}
                onChange={(e) => handleConfigChange('type', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="string">String</option>
                <option value="number">Number</option>
                <option value="boolean">Boolean</option>
                <option value="array">Array</option>
                <option value="object">Object</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Default Value
              </label>
              <input
                type="text"
                value={config.value || ''}
                onChange={(e) => handleConfigChange('value', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="default value"
              />
            </div>
          </div>
        );

      case 'logic':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Condition
              </label>
              <input
                type="text"
                value={config.condition || ''}
                onChange={(e) => handleConfigChange('condition', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="variable_name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Operator
              </label>
              <select
                value={config.operator || 'equals'}
                onChange={(e) => handleConfigChange('operator', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="equals">Equals</option>
                <option value="not_equals">Not Equals</option>
                <option value="greater_than">Greater Than</option>
                <option value="less_than">Less Than</option>
                <option value="contains">Contains</option>
                <option value="is_empty">Is Empty</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Value
              </label>
              <input
                type="text"
                value={config.value || ''}
                onChange={(e) => handleConfigChange('value', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="comparison value"
              />
            </div>
          </div>
        );

      case 'action':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Action Type
              </label>
              <select
                value={config.action || 'create'}
                onChange={(e) => handleConfigChange('action', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="create">Create</option>
                <option value="read">Read</option>
                <option value="update">Update</option>
                <option value="delete">Delete</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Model
              </label>
              <select
                value={config.model || ''}
                onChange={(e) => handleConfigChange('model', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select Model</option>
                <option value="User">User</option>
                <option value="Post">Post</option>
                <option value="Comment">Comment</option>
              </select>
            </div>
          </div>
        );

      case 'code':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Language
              </label>
              <select
                value={config.language || 'python'}
                onChange={(e) => handleConfigChange('language', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Code
              </label>
              <textarea
                value={config.code || ''}
                onChange={(e) => handleConfigChange('code', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
                rows={8}
                placeholder="# Enter your custom code here"
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center text-muted py-8">
            <p>No configuration available for this node type.</p>
          </div>
        );
    }
  };

  return (
    <div className="w-80 bg-surface border-l border-gray-200 shadow-card">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
            <Icon className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-foreground">Node Properties</h3>
            <p className="text-sm text-muted">{node.data.type} node</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Label
          </label>
          <input
            type="text"
            value={node.data.label || ''}
            onChange={(e) => handleLabelChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Node label"
          />
        </div>

        <div>
          <h4 className="font-medium text-foreground mb-3">Configuration</h4>
          {renderConfigFields()}
        </div>
      </div>
    </div>
  );
};

export default PropertyPanel;