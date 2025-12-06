import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { AutomatedStepNodeData } from '../../types/workflow';
import { getAutomations } from '../../services/api';
import type { AutomationAction } from '../../services/api';

interface AutomatedStepNodeFormProps {
  nodeData: AutomatedStepNodeData;
  onSubmit: (data: Partial<AutomatedStepNodeData>) => void;
}

interface FormData {
  title: string;
  actionId: string;
  actionParams: Record<string, string>;
}

export const AutomatedStepNodeForm: React.FC<AutomatedStepNodeFormProps> = ({
  nodeData,
  onSubmit,
}) => {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [selectedAction, setSelectedAction] = useState<AutomationAction | null>(null);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      title: nodeData.title || '',
      actionId: nodeData.actionId || '',
      actionParams: nodeData.actionParams || {},
    },
  });

  const actionId = watch('actionId');

  useEffect(() => {
    const loadAutomations = async () => {
      try {
        const data = await getAutomations();
        setAutomations(data);
        if (nodeData.actionId) {
          const action = data.find((a) => a.id === nodeData.actionId);
          setSelectedAction(action || null);
        }
      } catch (error) {
        console.error('Failed to load automations:', error);
      } finally {
        setLoading(false);
      }
    };
    loadAutomations();
  }, [nodeData.actionId]);

  useEffect(() => {
    if (actionId) {
      const action = automations.find((a) => a.id === actionId);
      setSelectedAction(action || null);
      if (action) {
        const newParams: Record<string, string> = {};
        action.params.forEach((param) => {
          newParams[param] = nodeData.actionParams?.[param] || '';
        });
        setValue('actionParams', newParams);
      }
    } else {
      setSelectedAction(null);
    }
  }, [actionId, automations, nodeData.actionParams, setValue]);

  const onFormSubmit = (data: FormData) => {
    onSubmit({
      title: data.title,
      actionId: data.actionId,
      actionParams: data.actionParams,
    });
  };

  if (loading) {
    return <div className="text-sm text-gray-600">Loading automations...</div>;
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          {...register('title', { required: 'Title is required' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter automated step title"
        />
        {errors.title && (
          <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Action <span className="text-red-500">*</span>
        </label>
        <select
          {...register('actionId', { required: 'Action is required' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select an action</option>
          {automations.map((automation) => (
            <option key={automation.id} value={automation.id}>
              {automation.label}
            </option>
          ))}
        </select>
        {errors.actionId && (
          <p className="text-xs text-red-500 mt-1">{errors.actionId.message}</p>
        )}
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Action Parameters
          </label>
          <div className="space-y-2">
            {selectedAction.params.map((param) => (
              <div key={param}>
                <label className="block text-xs text-gray-600 mb-1">{param}</label>
                <input
                  {...register(`actionParams.${param}`)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={`Enter ${param}`}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Save Changes
      </button>
    </form>
  );
};

