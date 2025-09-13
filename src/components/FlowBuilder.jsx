import React, { useState, useCallback } from 'react';
import ReactFlow, {
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
} from 'reactflow';
import 'reactflow/dist/style.css';

import NodePalette from './NodePalette';
import PropertyPanel from './PropertyPanel';
import CustomNode from './nodes/CustomNode';

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes = [
  {
    id: 'start',
    type: 'custom',
    position: { x: 100, y: 100 },
    data: { 
      label: 'Start',
      type: 'start',
      config: {}
    },
  },
];

const initialEdges = [];

const FlowBuilder = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [isPaletteOpen, setIsPaletteOpen] = useState(true);

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  const addNode = useCallback((nodeType, position = { x: 200, y: 200 }) => {
    const id = `${nodeType}_${Date.now()}`;
    const newNode = {
      id,
      type: 'custom',
      position,
      data: {
        label: nodeType.charAt(0).toUpperCase() + nodeType.slice(1),
        type: nodeType,
        config: getDefaultConfig(nodeType)
      },
    };
    setNodes((nds) => [...nds, newNode]);
  }, [setNodes]);

  const updateNodeData = useCallback((nodeId, newData) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, data: { ...node.data, ...newData } } : node
      )
    );
  }, [setNodes]);

  const getDefaultConfig = (nodeType) => {
    switch (nodeType) {
      case 'variable':
        return { name: '', type: 'string', value: '' };
      case 'logic':
        return { condition: '', operator: 'equals', value: '' };
      case 'action':
        return { action: 'create', model: '', fields: {} };
      case 'code':
        return { language: 'python', code: '# Custom Python code here\n' };
      default:
        return {};
    }
  };

  return (
    <div className="h-full flex bg-bg">
      {/* Node Palette */}
      <NodePalette 
        isOpen={isPaletteOpen}
        onToggle={() => setIsPaletteOpen(!isPaletteOpen)}
        onAddNode={addNode}
      />

      {/* Flow Canvas */}
      <div className={`flex-1 transition-all duration-300 ${isPaletteOpen ? 'ml-80' : 'ml-16'}`}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          className="bg-surface"
        >
          <Background variant="dots" gap={20} size={1} color="#e5e7eb" />
          <Controls className="bg-white shadow-card" />
          <MiniMap 
            className="bg-white shadow-card"
            nodeColor={(node) => {
              switch (node.data.type) {
                case 'start': return '#10b981';
                case 'end': return '#ef4444';
                case 'logic': return '#f59e0b';
                case 'action': return '#3b82f6';
                case 'code': return '#8b5cf6';
                case 'variable': return '#6b7280';
                default: return '#9ca3af';
              }
            }}
          />
        </ReactFlow>
      </div>

      {/* Property Panel */}
      <PropertyPanel 
        node={selectedNode}
        onUpdateNode={updateNodeData}
      />
    </div>
  );
};

export default FlowBuilder;