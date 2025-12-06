import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Panel,
} from 'reactflow';
import type { Node } from 'reactflow';
import 'reactflow/dist/style.css';
import { useWorkflow } from '../../contexts/WorkflowContext';
import { useWorkflowValidation } from '../../hooks/useWorkflowValidation';
import {
  StartNode,
  TaskNode,
  ApprovalNode,
  AutomatedStepNode,
  EndNode,
} from '../nodes';
import type { WorkflowNodeData } from '../../types/workflow';

const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automatedStep: AutomatedStepNode,
  end: EndNode,
};

interface WorkflowCanvasProps {
  onNodeSelect?: (nodeId: string | null) => void;
}

export const WorkflowCanvas: React.FC<WorkflowCanvasProps> = ({ onNodeSelect }) => {
  const {
    nodes,
    edges,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onNodeClick,
    onPaneClick,
    deleteNode,
  } = useWorkflow();

  const { getNodeErrors } = useWorkflowValidation();

  const nodesWithErrors = useMemo(() => {
    return nodes.map((node) => {
      const errors = getNodeErrors(node.id);
      return {
        ...node,
        data: {
          ...node.data,
          hasError: errors.length > 0,
          errorMessage: errors[0]?.message,
        },
      };
    });
  }, [nodes, getNodeErrors]);

  const handleNodeClick = useCallback(
    (event: React.MouseEvent, node: Node<WorkflowNodeData>) => {
      onNodeClick(event, node);
      onNodeSelect?.(node.id);
    },
    [onNodeClick, onNodeSelect]
  );

  const handlePaneClick = useCallback(() => {
    onPaneClick();
    onNodeSelect?.(null);
  }, [onPaneClick, onNodeSelect]);

  const handleDelete = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Delete' || event.key === 'Backspace') {
        if (selectedNode) {
          deleteNode(selectedNode.id);
        }
      }
    },
    [selectedNode, deleteNode]
  );

  return (
    <div className="w-full h-full" onKeyDown={handleDelete} tabIndex={0}>
      <ReactFlow
        nodes={nodesWithErrors}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        nodeTypes={nodeTypes}
        fitView
        deleteKeyCode={['Delete', 'Backspace']}
      >
        <Background />
        <Controls />
        <MiniMap />
        <Panel position="top-right" className="bg-white p-2 rounded shadow">
          <div className="text-xs text-gray-600">
            Nodes: {nodes.length} | Edges: {edges.length}
          </div>
        </Panel>
      </ReactFlow>
    </div>
  );
};

export const WorkflowCanvasWrapper = WorkflowCanvas;

