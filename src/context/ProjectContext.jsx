import React, { createContext, useContext, useState } from 'react';

const ProjectContext = createContext();

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};

const ProjectProvider = ({ children }) => {
  const [currentProject, setCurrentProject] = useState({
    projectId: '1',
    projectName: 'My First Backend',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    userId: 'user1'
  });

  const [flows, setFlows] = useState([
    {
      flowId: '1',
      projectId: '1',
      flowName: 'User Registration Flow',
      flowDefinition: { nodes: [], edges: [] },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]);

  const [dataModels, setDataModels] = useState([
    {
      modelId: '1',
      projectId: '1',
      modelName: 'User',
      schemaDefinition: {
        fields: [
          { name: 'id', type: 'string', required: true, primary: true },
          { name: 'email', type: 'string', required: true },
          { name: 'password', type: 'string', required: true },
          { name: 'createdAt', type: 'datetime', required: true }
        ]
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]);

  const [apiEndpoints, setApiEndpoints] = useState([
    {
      endpointId: '1',
      flowId: '1',
      path: '/api/users/register',
      method: 'POST',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ]);

  const updateFlow = (flowId, updates) => {
    setFlows(prev => prev.map(flow => 
      flow.flowId === flowId ? { ...flow, ...updates, updatedAt: new Date().toISOString() } : flow
    ));
  };

  const addDataModel = (model) => {
    const newModel = {
      ...model,
      modelId: Date.now().toString(),
      projectId: currentProject.projectId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setDataModels(prev => [...prev, newModel]);
  };

  const updateDataModel = (modelId, updates) => {
    setDataModels(prev => prev.map(model => 
      model.modelId === modelId ? { ...model, ...updates, updatedAt: new Date().toISOString() } : model
    ));
  };

  const addApiEndpoint = (endpoint) => {
    const newEndpoint = {
      ...endpoint,
      endpointId: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setApiEndpoints(prev => [...prev, newEndpoint]);
  };

  return (
    <ProjectContext.Provider value={{
      currentProject,
      setCurrentProject,
      flows,
      setFlows,
      updateFlow,
      dataModels,
      setDataModels,
      addDataModel,
      updateDataModel,
      apiEndpoints,
      setApiEndpoints,
      addApiEndpoint
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export default ProjectProvider;