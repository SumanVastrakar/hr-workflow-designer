import React from 'react';
import { useForm } from 'react-hook-form';
import type { StartNodeData } from '../../types/workflow';

interface StartNodeFormProps {
  nodeData: StartNodeData;
  onSubmit: (data: Partial<StartNodeData>) => void;
}

interface FormData {
  title: string;
  metadata: Array<{ key: string; value: string }>;
}

export const StartNodeForm: React.FC<StartNodeFormProps> = ({ nodeData, onSubmit }) => {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      title: nodeData.title || '',
      metadata: nodeData.metadata
        ? Object.entries(nodeData.metadata).map(([key, value]) => ({ key, value }))
        : [{ key: '', value: '' }],
    },
  });

  const metadataFields = watch('metadata');

  const onFormSubmit = (data: FormData) => {
    const metadataObj: Record<string, string> = {};
    data.metadata.forEach(({ key, value }) => {
      if (key && value) {
        metadataObj[key] = value;
      }
    });

    onSubmit({
      title: data.title,
      metadata: metadataObj,
    });
  };

  const addMetadataField = () => {
    const current = watch('metadata');
    setValue('metadata', [...current, { key: '', value: '' }]);
  };

  const removeMetadataField = (index: number) => {
    const current = watch('metadata');
    setValue('metadata', current.filter((_, i) => i !== index));
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Start Title <span className="text-red-500">*</span>
        </label>
        <input
          {...register('title', { required: 'Title is required' })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter start title"
        />
        {errors.title && (
          <p className="text-xs text-red-500 mt-1">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Metadata (Key-Value Pairs)
        </label>
        <div className="space-y-2">
          {metadataFields.map((_, index) => (
            <div key={index} className="flex gap-2">
              <input
                {...register(`metadata.${index}.key`)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Key"
              />
              <input
                {...register(`metadata.${index}.value`)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Value"
              />
              {metadataFields.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeMetadataField(index)}
                  className="px-3 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
                >
                  ×
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addMetadataField}
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            + Add Metadata Field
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

