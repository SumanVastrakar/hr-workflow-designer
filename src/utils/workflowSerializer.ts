import type { Node, Edge } from 'reactflow';
import type { WorkflowGraph, WorkflowNodeData } from '../types/workflow';

export const serializeWorkflow = (nodes: Node[], edges: Edge[]): WorkflowGraph => {
  return {
    nodes: nodes as Node<WorkflowNodeData>[],
    edges,
  };
};

export const generateNodeId = (type: string): string => {
  return `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

