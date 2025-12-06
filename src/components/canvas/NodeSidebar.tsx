import React from 'react';
import type { NodeType } from '../../types/workflow';
import { useWorkflow } from '../../contexts/WorkflowContext';

interface NodeTemplate {
  type: NodeType;
  label: string;
  description: string;
  icon: string;
  color: string;
}

const nodeTemplates: NodeTemplate[] = [
  {
    type: 'start',
    label: 'Start',
    description: 'Workflow entry point',
    icon: '●',
    color: 'bg-green-100 border-green-500 text-green-700',
  },
  {
    type: 'task',
    label: 'Task',
    description: 'Human task assignment',
    icon: '📋',
    color: 'bg-blue-100 border-blue-500 text-blue-700',
  },
  {
    type: 'approval',
    label: 'Approval',
    description: 'Manager/HR approval step',
    icon: '✓',
    color: 'bg-yellow-100 border-yellow-500 text-yellow-700',
  },
  {
    type: 'automatedStep',
    label: 'Automated',
    description: 'System-triggered action',
    icon: '⚡',
    color: 'bg-purple-100 border-purple-500 text-purple-700',
  },
  {
    type: 'end',
    label: 'End',
    description: 'Workflow completion',
    icon: '●',
    color: 'bg-red-100 border-red-500 text-red-700',
  },
];

export const NodeSidebar: React.FC = () => {
  const { addNode } = useWorkflow();

  const handleNodeClick = (type: NodeType) => {
    const position = {
      x: Math.random() * 400 + 100,
      y: Math.random() * 400 + 100,
    };
    addNode(type, position);
  };

  return (
    <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 h-full overflow-y-auto">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Node Types</h2>
      <p className="text-xs text-gray-600 mb-4">
        Click on a node type to add it to the canvas
      </p>
      <div className="space-y-2">
        {nodeTemplates.map((template) => (
          <button
            key={template.type}
            onClick={() => handleNodeClick(template.type)}
            className={`w-full p-3 rounded-lg border-2 ${template.color} hover:opacity-80 transition-opacity text-left`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{template.icon}</span>
              <span className="font-semibold text-sm">{template.label}</span>
            </div>
            <p className="text-xs opacity-75">{template.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

