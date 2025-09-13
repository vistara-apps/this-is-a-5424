import React, { useState } from 'react';
import { Plus, Globe, Edit, Trash2, Save, Play } from 'lucide-react';
import { useProject } from '../context/ProjectContext';

const APIEndpointManager = () => {
  const { apiEndpoints, flows, addApiEndpoint } = useProject();
  const [selectedEndpoint, setSelectedEndpoint] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editingEndpoint, setEditingEndpoint] = useState(null);

  const httpMethods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

  const handleCreateEndpoint = () => {
    const newEndpoint = {
      path: '/api/new-endpoint',
      method: 'GET',
      flowId: flows[0]?.flowId || ''
    };
    setEditingEndpoint(newEndpoint);
    setIsCreating(true);
  };

  const handleSaveEndpoint = () => {
    if (isCreating) {
      addApiEndpoint(editingEndpoint);
      setIsCreating(false);
    }
    setEditingEndpoint(null);
    setSelectedEndpoint(null);
  };

  const handleEditEndpoint = (endpoint) => {
    setSelectedEndpoint(endpoint);
    setEditingEndpoint({ ...endpoint });
    setIsCreating(false);
  };

  const getMethodColor = (method) => {
    switch (method) {
      case 'GET': return 'bg-green-500';
      case 'POST': return 'bg-blue-500';
      case 'PUT': return 'bg-yellow-500';
      case 'DELETE': return 'bg-red-500';
      case 'PATCH': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const generateSwaggerDoc = () => {
    const swagger = {
      openapi: "3.0.0",
      info: {
        title: "Generated API",
        version: "1.0.0",
        description: "Auto-generated API documentation"
      },
      paths: {}
    };

    apiEndpoints.forEach(endpoint => {
      if (!swagger.paths[endpoint.path]) {
        swagger.paths[endpoint.path] = {};
      }
      
      swagger.paths[endpoint.path][endpoint.method.toLowerCase()] = {
        summary: `${endpoint.method} ${endpoint.path}`,
        responses: {
          "200": {
            description: "Successful response",
            content: {
              "application/json": {
                schema: {
                  type: "object"
                }
              }
            }
          }
        }
      };
    });

    return JSON.stringify(swagger, null, 2);
  };

  return (
    <div className="h-full flex bg-bg">
      {/* Endpoints List */}
      <div className="w-80 bg-surface border-r border-gray-200 shadow-card">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">API Endpoints</h3>
            <button
              onClick={handleCreateEndpoint}
              className="flex items-center space-x-2 px-3 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm">New Endpoint</span>
            </button>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {apiEndpoints.map((endpoint) => (
            <div
              key={endpoint.endpointId}
              className={`p-3 bg-white border border-gray-200 rounded-lg cursor-pointer hover:shadow-md transition-all ${
                selectedEndpoint?.endpointId === endpoint.endpointId ? 'border-primary bg-blue-50' : ''
              }`}
              onClick={() => handleEditEndpoint(endpoint)}
            >
              <div className="flex items-center space-x-3">
                <div className={`px-2 py-1 ${getMethodColor(endpoint.method)} text-white text-xs font-bold rounded`}>
                  {endpoint.method}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-foreground text-sm truncate">
                    {endpoint.path}
                  </div>
                  <div className="text-xs text-muted">
                    Flow: {flows.find(f => f.flowId === endpoint.flowId)?.flowName || 'Unknown'}
                  </div>
                </div>
                <Edit className="w-4 h-4 text-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Endpoint Editor */}
      <div className="flex-1 p-6">
        {editingEndpoint ? (
          <div className="max-w-4xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {isCreating ? 'Create New Endpoint' : 'Edit Endpoint'}
                </h2>
                <p className="text-muted mt-1">
                  Configure the API endpoint and associate it with a logic flow
                </p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setEditingEndpoint(null);
                    setSelectedEndpoint(null);
                    setIsCreating(false);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEndpoint}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Endpoint</span>
                </button>
              </div>
            </div>

            {/* Endpoint Configuration */}
            <div className="bg-white rounded-lg shadow-card p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Endpoint Configuration</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    HTTP Method
                  </label>
                  <select
                    value={editingEndpoint.method}
                    onChange={(e) => setEditingEndpoint({ ...editingEndpoint, method: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {httpMethods.map(method => (
                      <option key={method} value={method}>{method}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Path
                  </label>
                  <input
                    type="text"
                    value={editingEndpoint.path}
                    onChange={(e) => setEditingEndpoint({ ...editingEndpoint, path: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="/api/users"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Associated Logic Flow
                </label>
                <select
                  value={editingEndpoint.flowId}
                  onChange={(e) => setEditingEndpoint({ ...editingEndpoint, flowId: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select a flow</option>
                  {flows.map(flow => (
                    <option key={flow.flowId} value={flow.flowId}>
                      {flow.flowName}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preview */}
            <div className="bg-white rounded-lg shadow-card p-6">
              <h3 className="font-semibold text-foreground mb-4">Endpoint Preview</h3>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-3 mb-2">
                  <div className={`px-2 py-1 ${getMethodColor(editingEndpoint.method)} text-white text-xs font-bold rounded`}>
                    {editingEndpoint.method}
                  </div>
                  <code className="text-sm font-mono">{editingEndpoint.path}</code>
                </div>
                
                <div className="text-sm text-muted">
                  Flow: {flows.find(f => f.flowId === editingEndpoint.flowId)?.flowName || 'No flow selected'}
                </div>
              </div>

              <div className="mt-4 flex space-x-3">
                <button className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-md hover:bg-orange-600 transition-colors">
                  <Play className="w-4 h-4" />
                  <span>Test Endpoint</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">API Documentation</h2>
                <p className="text-muted mt-1">
                  Auto-generated OpenAPI specification for your endpoints
                </p>
              </div>
              <button
                onClick={handleCreateEndpoint}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Endpoint</span>
              </button>
            </div>

            <div className="flex-1 bg-white rounded-lg shadow-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">OpenAPI Specification</h3>
                <button className="px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded-md text-sm transition-colors">
                  Copy to Clipboard
                </button>
              </div>
              
              <pre className="bg-gray-50 p-4 rounded-lg overflow-auto text-sm font-mono text-foreground">
                {generateSwaggerDoc()}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default APIEndpointManager;