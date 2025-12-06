import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { useWorkflowCanvas } from '../hooks/useWorkflowCanvas';

interface WorkflowContextType {
  nodes: ReturnType<typeof useWorkflowCanvas>['nodes'];
  edges: ReturnType<typeof useWorkflowCanvas>['edges'];
  selectedNode: ReturnType<typeof useWorkflowCanvas>['selectedNode'];
  onNodesChange: ReturnType<typeof useWorkflowCanvas>['onNodesChange'];
  onEdgesChange: ReturnType<typeof useWorkflowCanvas>['onEdgesChange'];
  onConnect: ReturnType<typeof useWorkflowCanvas>['onConnect'];
  addNode: ReturnType<typeof useWorkflowCanvas>['addNode'];
  updateNodeData: ReturnType<typeof useWorkflowCanvas>['updateNodeData'];
  deleteNode: ReturnType<typeof useWorkflowCanvas>['deleteNode'];
  deleteEdge: ReturnType<typeof useWorkflowCanvas>['deleteEdge'];
  onNodeClick: ReturnType<typeof useWorkflowCanvas>['onNodeClick'];
  onPaneClick: ReturnType<typeof useWorkflowCanvas>['onPaneClick'];
  setNodes: ReturnType<typeof useWorkflowCanvas>['setNodes'];
  setEdges: ReturnType<typeof useWorkflowCanvas>['setEdges'];
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined);

export const WorkflowProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const workflowState = useWorkflowCanvas();

  return (
    <WorkflowContext.Provider value={workflowState}>
      {children}
    </WorkflowContext.Provider>
  );
};

export const useWorkflow = () => {
  const context = useContext(WorkflowContext);
  if (!context) {
    throw new Error('useWorkflow must be used within a WorkflowProvider');
  }
  return context;
};

