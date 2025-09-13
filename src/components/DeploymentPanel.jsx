import React, { useState } from 'react';
import { Cloud, Server, Zap, Settings, Play, CheckCircle, Clock } from 'lucide-react';

const DeploymentPanel = () => {
  const [selectedProvider, setSelectedProvider] = useState('vercel');
  const [deploymentStatus, setDeploymentStatus] = useState('ready'); // ready, deploying, deployed, error
  const [deploymentUrl, setDeploymentUrl] = useState('');

  const providers = [
    {
      id: 'vercel',
      name: 'Vercel',
      icon: Zap,
      description: 'Serverless deployment with automatic scaling',
      features: ['Zero configuration', 'Global CDN', 'Instant deployments'],
      recommended: true
    },
    {
      id: 'aws',
      name: 'AWS Lambda',
      icon: Cloud,
      description: 'Scalable serverless functions on Amazon Web Services',
      features: ['Pay per request', 'Auto scaling', 'Global regions']
    },
    {
      id: 'heroku',
      name: 'Heroku',
      icon: Server,
      description: 'Simple container-based deployment platform',
      features: ['Easy setup', 'Add-ons ecosystem', 'Built-in CI/CD']
    }
  ];

  const handleDeploy = async () => {
    setDeploymentStatus('deploying');
    
    // Simulate deployment process
    setTimeout(() => {
      setDeploymentStatus('deployed');
      setDeploymentUrl(`https://my-backend-${Date.now()}.${selectedProvider}.app`);
    }, 3000);
  };

  const getStatusIcon = () => {
    switch (deploymentStatus) {
      case 'deploying':
        return <Clock className="w-5 h-5 text-yellow-500 animate-spin" />;
      case 'deployed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      default:
        return <Play className="w-5 h-5" />;
    }
  };

  const getStatusText = () => {
    switch (deploymentStatus) {
      case 'deploying':
        return 'Deploying...';
      case 'deployed':
        return 'Deployed Successfully';
      default:
        return 'Deploy Backend';
    }
  };

  return (
    <div className="h-full bg-bg p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Deploy Your Backend</h2>
          <p className="text-muted">
            Choose a deployment provider and launch your backend with one click
          </p>
        </div>

        {/* Deployment Providers */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-4">Choose Deployment Provider</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {providers.map((provider) => {
              const Icon = provider.icon;
              const isSelected = selectedProvider === provider.id;
              
              return (
                <div
                  key={provider.id}
                  className={`relative p-6 bg-white border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                    isSelected ? 'border-primary bg-blue-50' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedProvider(provider.id)}
                >
                  {provider.recommended && (
                    <div className="absolute -top-2 -right-2 bg-accent text-white text-xs px-2 py-1 rounded-full">
                      Recommended
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`w-10 h-10 ${isSelected ? 'bg-primary' : 'bg-gray-500'} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="font-semibold text-foreground">{provider.name}</h4>
                  </div>
                  
                  <p className="text-sm text-muted mb-3">{provider.description}</p>
                  
                  <ul className="space-y-1">
                    {provider.features.map((feature, index) => (
                      <li key={index} className="text-xs text-muted flex items-center">
                        <div className="w-1 h-1 bg-muted rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Deployment Configuration */}
        <div className="bg-white rounded-lg shadow-card p-6 mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <Settings className="w-5 h-5 text-muted" />
            <h3 className="font-semibold text-foreground">Deployment Configuration</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Environment
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="production">Production</option>
                <option value="staging">Staging</option>
                <option value="development">Development</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Region
              </label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="us-east-1">US East (Virginia)</option>
                <option value="us-west-2">US West (Oregon)</option>
                <option value="eu-west-1">Europe (Ireland)</option>
                <option value="ap-southeast-1">Asia Pacific (Singapore)</option>
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-foreground mb-2">
              Environment Variables
            </label>
            <textarea
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
              rows={4}
              placeholder="DATABASE_URL=postgresql://...
API_KEY=your_api_key_here
NODE_ENV=production"
            />
          </div>
        </div>

        {/* Deployment Status */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="font-semibold text-foreground mb-4">Deployment Status</h3>
          
          {deploymentStatus === 'deployed' && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="font-medium text-green-800">Deployment Successful!</span>
              </div>
              <p className="text-sm text-green-700 mb-3">
                Your backend is now live and accessible at:
              </p>
              <div className="flex items-center space-x-3">
                <code className="px-3 py-2 bg-white border border-green-200 rounded text-sm font-mono text-green-800">
                  {deploymentUrl}
                </code>
                <button className="px-3 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors text-sm">
                  Visit Site
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getStatusIcon()}
              <span className="font-medium text-foreground">
                {getStatusText()}
              </span>
            </div>
            
            <button
              onClick={handleDeploy}
              disabled={deploymentStatus === 'deploying'}
              className={`flex items-center space-x-2 px-6 py-3 rounded-md transition-all ${
                deploymentStatus === 'deploying'
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-accent hover:bg-orange-600 text-white shadow-md hover:shadow-lg'
              }`}
            >
              {getStatusIcon()}
              <span className="font-medium">{getStatusText()}</span>
            </button>
          </div>

          {deploymentStatus === 'deploying' && (
            <div className="mt-4">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-muted">Building your backend...</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeploymentPanel;