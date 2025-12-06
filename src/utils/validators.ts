import type { WorkflowNode, ValidationResult, ValidationError } from '../types/workflow';

export const validateWorkflow = (nodes: WorkflowNode[]): ValidationResult => {
  const errors: ValidationError[] = [];

  const startNodes = nodes.filter((n) => n.data.type === 'start');
  if (startNodes.length === 0) {
    errors.push({
      message: 'Workflow must have at least one Start node',
      type: 'error',
    });
  } else if (startNodes.length > 1) {
    errors.push({
      message: 'Workflow can only have one Start node',
      type: 'error',
    });
  }

  const endNodes = nodes.filter((n) => n.data.type === 'end');
  if (endNodes.length === 0) {
    errors.push({
      message: 'Workflow must have at least one End node',
      type: 'error',
    });
  }

  nodes.forEach((node) => {
    if (node.data.type === 'task' && !node.data.assignee) {
      errors.push({
        nodeId: node.id,
        message: 'Task node must have an assignee',
        type: 'error',
      });
    }
    if (node.data.type === 'approval' && !node.data.approverRole) {
      errors.push({
        nodeId: node.id,
        message: 'Approval node must have an approver role',
        type: 'error',
      });
    }
    if (node.data.type === 'automatedStep' && !node.data.actionId) {
      errors.push({
        nodeId: node.id,
        message: 'Automated step node must have an action selected',
        type: 'error',
      });
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
  };
};

