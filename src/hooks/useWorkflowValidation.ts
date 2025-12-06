import { useMemo } from 'react';
import { validateWorkflow } from '../utils/validators';
import { useWorkflow } from '../contexts/WorkflowContext';

export const useWorkflowValidation = () => {
  const { nodes } = useWorkflow();

  const validationResult = useMemo(() => {
    return validateWorkflow(nodes);
  }, [nodes]);

  const getNodeErrors = (nodeId: string) => {
    return validationResult.errors.filter((error) => error.nodeId === nodeId);
  };

  return {
    validationResult,
    getNodeErrors,
    isValid: validationResult.isValid,
    errors: validationResult.errors,
  };
};

