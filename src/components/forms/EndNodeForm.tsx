import React from 'react';
import { useForm } from 'react-hook-form';
import type { EndNodeData } from '../../types/workflow';

interface EndNodeFormProps {
  nodeData: EndNodeData;
  onSubmit: (data: Partial<EndNodeData>) => void;
}

interface FormData {
  title: string;
  endMessage: string;
  summaryFlag: boolean;
}

export const EndNodeForm: React.FC<EndNodeFormProps> = ({ nodeData, onSubmit }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      title: nodeData.title || '',
      endMessage: nodeData.endMessage || '',
      summaryFlag: nodeData.summaryFlag || false,
    },
  });

  const onFormSubmit = (data: FormData) => {
    onSubmit({
      title: data.title,
      endMessage: data.endMessage,
      summaryFlag: data.summaryFlag,
    });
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
          placeholder="Enter end node title"
        />
        {errors.title && (
          <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          End Message
        </label>
        <textarea
          {...register('endMessage')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
          placeholder="Enter completion message"
        />
      </div>

      <div className="flex items-center">
        <input
          {...register('summaryFlag')}
          type="checkbox"
          id="summaryFlag"
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <label htmlFor="summaryFlag" className="ml-2 text-sm text-gray-700">
          Show Summary Flag
        </label>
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

