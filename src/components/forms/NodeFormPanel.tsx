import React from 'react';
import { useWorkflow } from '../../contexts/WorkflowContext';
import { StartNodeForm } from './StartNodeForm';
import { TaskNodeForm } from './TaskNodeForm';
import { ApprovalNodeForm } from './ApprovalNodeForm';
import { AutomatedStepNodeForm } from './AutomatedStepNodeForm';
import { EndNodeForm } from './EndNodeForm';
import type {
  StartNodeData,
  TaskNodeData,
  ApprovalNodeData,
  AutomatedStepNodeData,
  EndNodeData,
} from '../../types/workflow';

export const NodeFormPanel: React.FC = () => {
  const { selectedNode, updateNodeData } = useWorkflow();

  if (!selectedNode) {
    return (
      <div className="w-80 bg-gray-50 border-l border-gray-200 p-4 h-full flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p className="text-sm">Select a node to edit</p>
        </div>
      </div>
    );
  }

  const handleSubmit = (data: any) => {
    updateNodeData(selectedNode.id, data);
  };

  const renderForm = () => {
    switch (selectedNode.data.type) {
      case 'start':
        return (
          <StartNodeForm
            nodeData={selectedNode.data as StartNodeData}
            onSubmit={handleSubmit}
          />
        );
      case 'task':
        return (
          <TaskNodeForm
            nodeData={selectedNode.data as TaskNodeData}
            onSubmit={handleSubmit}
          />
        );
      case 'approval':
        return (
          <ApprovalNodeForm
            nodeData={selectedNode.data as ApprovalNodeData}
            onSubmit={handleSubmit}
          />
        );
      case 'automatedStep':
        return (
          <AutomatedStepNodeForm
            nodeData={selectedNode.data as AutomatedStepNodeData}
            onSubmit={handleSubmit}
          />
        );
      case 'end':
        return (
          <EndNodeForm
            nodeData={selectedNode.data as EndNodeData}
            onSubmit={handleSubmit}
          />
        );
      default:
        return <div>Unknown node type</div>;
    }
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-4 h-full overflow-y-auto">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          Edit {selectedNode.data.type} Node
        </h3>
        <p className="text-xs text-gray-500 mt-1">Node ID: {selectedNode.id}</p>
      </div>
      {renderForm()}
    </div>
  );
};

