import React, { useState } from 'react';
import { useWorkflow } from '../../contexts/WorkflowContext';
import { useWorkflowValidation } from '../../hooks/useWorkflowValidation';
import { serializeWorkflow } from '../../utils/workflowSerializer';
import { simulateWorkflowExecution } from '../../services/api';
import type { SimulationStep } from '../../types/workflow';

export const WorkflowSandbox: React.FC = () => {
  const { nodes, edges } = useWorkflow();
  const { validationResult } = useWorkflowValidation();
  const [isOpen, setIsOpen] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [simulationSteps, setSimulationSteps] = useState<SimulationStep[]>([]);
  const [simulationError, setSimulationError] = useState<string | null>(null);

  const handleTestWorkflow = async () => {
    setIsRunning(true);
    setSimulationSteps([]);
    setSimulationError(null);

    try {
      const workflow = serializeWorkflow(nodes, edges);
      const result = await simulateWorkflowExecution(workflow);

      if (result.success) {
        setSimulationSteps(result.steps);
      } else {
        setSimulationError(result.errors?.join(', ') || 'Simulation failed');
        setSimulationSteps(result.steps || []);
      }
    } catch (error) {
      setSimulationError(
        error instanceof Error ? error.message : 'Failed to simulate workflow'
      );
    } finally {
      setIsRunning(false);
    }
  };

  const getStatusColor = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return 'text-green-600 bg-green-50';
      case 'running':
        return 'text-blue-600 bg-blue-50';
      case 'failed':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusIcon = (status: SimulationStep['status']) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'running':
        return '⟳';
      case 'failed':
        return '✗';
      default:
        return '○';
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4">
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700"
        >
          Test Workflow
        </button>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">Workflow Sandbox</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>

        <div className="p-4 border-b border-gray-200">
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Validation Status</h3>
            {validationResult.isValid ? (
              <div className="text-green-600 text-sm">✓ Workflow is valid</div>
            ) : (
              <div className="text-red-600 text-sm">
                ✗ Workflow has {validationResult.errors.length} error(s)
                <ul className="list-disc list-inside mt-1 ml-4">
                  {validationResult.errors.map((error, index) => (
                    <li key={index} className="text-xs">
                      {error.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            onClick={handleTestWorkflow}
            disabled={isRunning || !validationResult.isValid}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isRunning ? 'Running...' : 'Run Simulation'}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {simulationError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm font-medium">Error:</p>
              <p className="text-red-600 text-xs mt-1">{simulationError}</p>
            </div>
          )}

          {simulationSteps.length === 0 && !isRunning && (
            <div className="text-center text-gray-500 py-8">
              <p>No simulation results yet.</p>
              <p className="text-xs mt-2">Click "Run Simulation" to test your workflow.</p>
            </div>
          )}

          {isRunning && simulationSteps.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              <p>Running simulation...</p>
            </div>
          )}

          {simulationSteps.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-medium text-gray-700 mb-2">
                Execution Log ({simulationSteps.length} steps)
              </h3>
              {simulationSteps.map((step, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-md border ${getStatusColor(step.status)}`}
                >
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-sm">
                      {getStatusIcon(step.status)} Step {step.step}
                    </span>
                    <div className="flex-1">
                      <div className="text-xs font-medium">
                        {step.nodeType.toUpperCase()}: {step.nodeId}
                      </div>
                      <div className="text-xs mt-1">{step.message}</div>
                      <div className="text-xs opacity-75 mt-1">
                        {new Date(step.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

