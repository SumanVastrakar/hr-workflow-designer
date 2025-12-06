import axios from 'axios';
import type { AutomationAction, SimulationResult, WorkflowGraph } from '../types/workflow';
import { mockAutomations, simulateWorkflow } from './mockData';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getAutomations = async (): Promise<AutomationAction[]> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return Promise.resolve(mockAutomations);
};

export const simulateWorkflowExecution = async (
  workflow: WorkflowGraph
): Promise<SimulationResult> => {
  return simulateWorkflow(workflow);
};

export type { AutomationAction } from '../types/workflow';

export default apiClient;

