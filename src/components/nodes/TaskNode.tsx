import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { TaskNodeData } from '../../types/workflow';

export const TaskNode = ({ data, selected }: NodeProps<TaskNodeData>) => {
  const hasError = (data as any).hasError;
  const errorMessage = (data as any).errorMessage;

  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[180px] relative ${
        hasError
          ? 'border-red-500 bg-red-50'
          : selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-blue-400 bg-white'
      }`}
    >
      {hasError && (
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">!</span>
        </div>
      )}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-blue-100 flex items-center justify-center">
          <svg
            className="w-5 h-5 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </div>
        <div className="font-semibold text-sm text-gray-800">Task</div>
      </div>
      <div className="mt-2 text-xs font-medium text-gray-800">{data.title}</div>
      {data.assignee && (
        <div className="mt-1 text-xs text-gray-500">Assignee: {data.assignee}</div>
      )}
      {hasError && errorMessage && (
        <div className="mt-1 text-xs text-red-600 font-medium">{errorMessage}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
};

