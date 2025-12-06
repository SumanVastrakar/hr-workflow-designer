import type { AutomationAction, SimulationResult, WorkflowGraph, SimulationStep } from '../types/workflow';

export const mockAutomations: AutomationAction[] = [
  {
    id: 'send_email',
    label: 'Send Email',
    params: ['to', 'subject', 'body'],
  },
  {
    id: 'generate_doc',
    label: 'Generate Document',
    params: ['template', 'recipient'],
  },
  {
    id: 'create_calendar_event',
    label: 'Create Calendar Event',
    params: ['title', 'date', 'attendees'],
  },
  {
    id: 'update_hr_system',
    label: 'Update HR System',
    params: ['employeeId', 'field', 'value'],
  },
  {
    id: 'send_slack_notification',
    label: 'Send Slack Notification',
    params: ['channel', 'message'],
  },
];

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const simulateWorkflow = async (workflow: WorkflowGraph): Promise<SimulationResult> => {
  await delay(500);

  const steps: SimulationStep[] = [];
  const errors: string[] = [];

  const startNodes = workflow.nodes.filter((n) => n.data.type === 'start');
  const endNodes = workflow.nodes.filter((n) => n.data.type === 'end');

  if (startNodes.length === 0) {
    errors.push('Workflow must have at least one Start node');
  }
  if (startNodes.length > 1) {
    errors.push('Workflow can only have one Start node');
  }
  if (endNodes.length === 0) {
    errors.push('Workflow must have at least one End node');
  }

  if (errors.length > 0) {
    return {
      success: false,
      steps: [],
      errors,
    };
  }

  const adjacencyMap = new Map<string, string[]>();
  workflow.edges.forEach((edge) => {
    const source = edge.source;
    if (!adjacencyMap.has(source)) {
      adjacencyMap.set(source, []);
    }
    adjacencyMap.get(source)!.push(edge.target);
  });

  const startNode = startNodes[0];
  if (!startNode) {
    return {
      success: false,
      steps: [],
      errors: ['No start node found'],
    };
  }

  const visited = new Set<string>();
  const queue: { nodeId: string; step: number }[] = [{ nodeId: startNode.id, step: 1 }];

  while (queue.length > 0) {
    const { nodeId, step } = queue.shift()!;
    if (visited.has(nodeId)) continue;

    visited.add(nodeId);
    const node = workflow.nodes.find((n) => n.id === nodeId);
    if (!node) continue;

    steps.push({
      step,
      nodeId,
      nodeType: node.data.type,
      status: 'running',
      message: `Executing ${node.data.type} node: ${node.data.title}`,
      timestamp: new Date().toISOString(),
    });

    await delay(300);

    const stepIndex = steps.length - 1;
    steps[stepIndex] = {
      ...steps[stepIndex],
      status: 'completed',
      message: `Completed ${node.data.type} node: ${node.data.title}`,
    };

    const nextNodes = adjacencyMap.get(nodeId) || [];
    nextNodes.forEach((nextNodeId) => {
      if (!visited.has(nextNodeId)) {
        queue.push({ nodeId: nextNodeId, step: step + 1 });
      }
    });
  }

  const orphanedNodes = workflow.nodes.filter((n) => !visited.has(n.id));
  if (orphanedNodes.length > 0) {
    errors.push(`Found ${orphanedNodes.length} orphaned node(s) that are not reachable from start node`);
  }

  return {
    success: errors.length === 0,
    steps,
    errors: errors.length > 0 ? errors : undefined,
  };
};

