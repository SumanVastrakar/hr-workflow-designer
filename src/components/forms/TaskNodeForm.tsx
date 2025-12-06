import React from 'react';
import { useForm } from 'react-hook-form';
import type { TaskNodeData } from '../../types/workflow';

interface TaskNodeFormProps {
  nodeData: TaskNodeData;
  onSubmit: (data: Partial<TaskNodeData>) => void;
}

interface FormData {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: Array<{ key: string; value: string }>;
}

export const TaskNodeForm: React.FC<TaskNodeFormProps> = ({ nodeData, onSubmit }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      title: nodeData.title || '',
      description: nodeData.description || '',
      assignee: nodeData.assignee || '',
      dueDate: nodeData.dueDate || '',
      customFields: nodeData.customFields
        ? Object.entries(nodeData.customFields).map(([key, value]) => ({ key, value }))
        : [{ key: '', value: '' }],
    },
  });

  const customFields = watch('customFields');

  const onFormSubmit = (data: FormData) => {
    const customFieldsObj: Record<string, string> = {};
    data.customFields.forEach(({ key, value }) => {
      if (key && value) {
        customFieldsObj[key] = value;
      }
    });

    onSubmit({
      title: data.title,
      description: data.description,
      assignee: data.assignee,
      dueDate: data.dueDate,
      customFields: customFieldsObj,
    });
  };

  const addCustomField = () => {
    const current = watch('customFields');
    setValue('customFields', [...current, { key: '', value: '' }]);
  };

  const removeCustomField = (index: number) => {
    const current = watch('customFields');
    setValue('customFields', current.filter((_, i) => i !== index));
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          {...register('title', { required: 'Title is required' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter task title"
        />
        {errors.title && (
          <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          {...register('description')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
          placeholder="Enter task description"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Assignee <span className="text-red-500">*</span>
        </label>
        <input
          {...register('assignee', { required: 'Assignee is required' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter assignee name"
        />
        {errors.assignee && (
          <p className="text-xs text-red-500 mt-1">{errors.assignee.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Due Date
        </label>
        <input
          {...register('dueDate')}
          type="date"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom Fields (Key-Value Pairs)
        </label>
        <div className="space-y-2">
          {customFields.map((_, index) => (
            <div key={index} className="flex gap-2">
              <input
                {...register(`customFields.${index}.key`)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Key"
              />
              <input
                {...register(`customFields.${index}.value`)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Value"
              />
              {customFields.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeCustomField(index)}
                  className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addCustomField}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            + Add Custom Field
          </button>
        </div>
      </div>

      <button
        type="submit"
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Save Changes
      </button>
    </form>
  );
};

