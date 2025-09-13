import React, { useState } from 'react';
import { Plus, Database, Edit, Trash2, Save } from 'lucide-react';
import { useProject } from '../context/ProjectContext';

const DataModelEditor = () => {
  const { dataModels, addDataModel, updateDataModel } = useProject();
  const [selectedModel, setSelectedModel] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editingModel, setEditingModel] = useState(null);

  const fieldTypes = [
    'string', 'number', 'boolean', 'datetime', 'text', 'email', 'password'
  ];

  const handleCreateModel = () => {
    const newModel = {
      modelName: 'New Model',
      schemaDefinition: {
        fields: [
          { name: 'id', type: 'string', required: true, primary: true }
        ]
      }
    };
    setEditingModel(newModel);
    setIsCreating(true);
  };

  const handleSaveModel = () => {
    if (isCreating) {
      addDataModel(editingModel);
      setIsCreating(false);
    } else {
      updateDataModel(selectedModel.modelId, editingModel);
    }
    setEditingModel(null);
    setSelectedModel(null);
  };

  const handleEditModel = (model) => {
    setSelectedModel(model);
    setEditingModel({ ...model });
    setIsCreating(false);
  };

  const addField = () => {
    const newField = { name: 'new_field', type: 'string', required: false, primary: false };
    setEditingModel({
      ...editingModel,
      schemaDefinition: {
        ...editingModel.schemaDefinition,
        fields: [...editingModel.schemaDefinition.fields, newField]
      }
    });
  };

  const updateField = (index, updates) => {
    const updatedFields = editingModel.schemaDefinition.fields.map((field, i) =>
      i === index ? { ...field, ...updates } : field
    );
    setEditingModel({
      ...editingModel,
      schemaDefinition: {
        ...editingModel.schemaDefinition,
        fields: updatedFields
      }
    });
  };

  const removeField = (index) => {
    const updatedFields = editingModel.schemaDefinition.fields.filter((_, i) => i !== index);
    setEditingModel({
      ...editingModel,
      schemaDefinition: {
        ...editingModel.schemaDefinition,
        fields: updatedFields
      }
    });
  };

  return (
    <div className="h-full flex bg-bg">
      {/* Models List */}
      <div className="w-80 bg-surface border-r border-gray-200 shadow-card">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-foreground">Data Models</h3>
            <button
              onClick={handleCreateModel}
              className="flex items-center space-x-2 px-3 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm">New Model</span>
            </button>
          </div>
        </div>

        <div className="p-4 space-y-3">
          {dataModels.map((model) => (
            <div
              key={model.modelId}
              className={`p-3 bg-white border border-gray-200 rounded-lg cursor-pointer hover:shadow-md transition-all ${
                selectedModel?.modelId === model.modelId ? 'border-primary bg-blue-50' : ''
              }`}
              onClick={() => handleEditModel(model)}
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-md flex items-center justify-center">
                  <Database className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-foreground truncate">
                    {model.modelName}
                  </div>
                  <div className="text-xs text-muted">
                    {model.schemaDefinition.fields.length} fields
                  </div>
                </div>
                <Edit className="w-4 h-4 text-muted" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Editor */}
      <div className="flex-1 p-6">
        {editingModel ? (
          <div className="max-w-4xl">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground">
                  {isCreating ? 'Create New Model' : 'Edit Model'}
                </h2>
                <p className="text-muted mt-1">
                  Define the structure and fields for your data model
                </p>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setEditingModel(null);
                    setSelectedModel(null);
                    setIsCreating(false);
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveModel}
                  className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Model</span>
                </button>
              </div>
            </div>

            {/* Model Name */}
            <div className="bg-white rounded-lg shadow-card p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-4">Model Information</h3>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Model Name
                </label>
                <input
                  type="text"
                  value={editingModel.modelName}
                  onChange={(e) => setEditingModel({ ...editingModel, modelName: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="User, Post, Comment, etc."
                />
              </div>
            </div>

            {/* Fields */}
            <div className="bg-white rounded-lg shadow-card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Fields</h3>
                <button
                  onClick={addField}
                  className="flex items-center space-x-2 px-3 py-2 bg-accent text-white rounded-md hover:bg-orange-600 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span className="text-sm">Add Field</span>
                </button>
              </div>

              <div className="space-y-4">
                {editingModel.schemaDefinition.fields.map((field, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg">
                    <div className="grid grid-cols-12 gap-4 items-center">
                      <div className="col-span-3">
                        <label className="block text-xs font-medium text-muted mb-1">
                          Field Name
                        </label>
                        <input
                          type="text"
                          value={field.name}
                          onChange={(e) => updateField(index, { name: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-muted mb-1">
                          Type
                        </label>
                        <select
                          value={field.type}
                          onChange={(e) => updateField(index, { type: e.target.value })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                        >
                          {fieldTypes.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-muted mb-1">
                          Options
                        </label>
                        <div className="flex space-x-2">
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={field.required}
                              onChange={(e) => updateField(index, { required: e.target.checked })}
                              className="mr-1"
                            />
                            <span className="text-xs">Required</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={field.primary}
                              onChange={(e) => updateField(index, { primary: e.target.checked })}
                              className="mr-1"
                            />
                            <span className="text-xs">Primary</span>
                          </label>
                        </div>
                      </div>
                      <div className="col-span-1">
                        <button
                          onClick={() => removeField(index)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Database className="w-16 h-16 text-muted mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Select a Model to Edit
              </h3>
              <p className="text-muted mb-6">
                Choose a data model from the sidebar or create a new one
              </p>
              <button
                onClick={handleCreateModel}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-600 transition-colors mx-auto"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Model</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataModelEditor;