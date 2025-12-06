import React from 'react';
import { useForm } from 'react-hook-form';
import type { ApprovalNodeData } from '../../types/workflow';

interface ApprovalNodeFormProps {
  nodeData: ApprovalNodeData;
  onSubmit: (data: Partial<ApprovalNodeData>) => void;
}

interface FormData {
  title: string;
  approverRole: string;
  autoApproveThreshold: number | '';
}

export const ApprovalNodeForm: React.FC<ApprovalNodeFormProps> = ({
  nodeData,
  onSubmit,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      title: nodeData.title || '',
      approverRole: nodeData.approverRole || '',
      autoApproveThreshold: nodeData.autoApproveThreshold || '',
    },
  });

  const onFormSubmit = (data: FormData) => {
    onSubmit({
      title: data.title,
      approverRole: data.approverRole,
      autoApproveThreshold:
        data.autoApproveThreshold !== '' ? Number(data.autoApproveThreshold) : undefined,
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
          placeholder="Enter approval title"
        />
        {errors.title && (
          <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Approver Role <span className="text-red-500">*</span>
        </label>
        <select
          {...register('approverRole', { required: 'Approver role is required' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select role</option>
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
          <option value="VP">VP</option>
          <option value="CEO">CEO</option>
        </select>
        {errors.approverRole && (
          <p className="text-xs text-red-500 mt-1">{errors.approverRole.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Auto-Approve Threshold
        </label>
        <input
          {...register('autoApproveThreshold', {
            min: { value: 0, message: 'Threshold must be >= 0' },
            max: { value: 100, message: 'Threshold must be <= 100' },
          })}
          type="number"
          min="0"
          max="100"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter threshold (0-100)"
        />
        {errors.autoApproveThreshold && (
          <p className="text-xs text-red-500 mt-1">
            {errors.autoApproveThreshold.message}
          </p>
        )}
        <p className="text-xs text-gray-500 mt-1">
          Auto-approve if score is above this threshold
        </p>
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

