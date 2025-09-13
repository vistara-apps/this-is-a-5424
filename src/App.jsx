import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import FlowBuilder from './components/FlowBuilder';
import DataModelEditor from './components/DataModelEditor';
import APIEndpointManager from './components/APIEndpointManager';
import DeploymentPanel from './components/DeploymentPanel';
import ProjectProvider from './context/ProjectContext';

function App() {
  const [activeView, setActiveView] = useState('flows');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderMainContent = () => {
    switch (activeView) {
      case 'flows':
        return <FlowBuilder />;
      case 'data-models':
        return <DataModelEditor />;
      case 'api-endpoints':
        return <APIEndpointManager />;
      case 'deployment':
        return <DeploymentPanel />;
      default:
        return <FlowBuilder />;
    }
  };

  return (
    <ProjectProvider>
      <div className="h-screen bg-bg flex flex-col overflow-hidden">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar 
            activeView={activeView}
            setActiveView={setActiveView}
            collapsed={sidebarCollapsed}
            setCollapsed={setSidebarCollapsed}
          />
          <main className={`flex-1 overflow-hidden transition-all duration-300 ${
            sidebarCollapsed ? 'ml-16' : 'ml-64'
          }`}>
            {renderMainContent()}
          </main>
        </div>
      </div>
    </ProjectProvider>
  );
}

export default App;