import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { ApprovalNodeData } from '../../types/workflow';

export const ApprovalNode = ({ data, selected }: NodeProps<ApprovalNodeData>) => {
  const hasError = (data as any).hasError;
  const errorMessage = (data as any).errorMessage;

  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[180px] relative ${
        hasError
          ? 'border-red-500 bg-red-50'
          : selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-yellow-400 bg-white'
      }`}
    >
      {hasError && (
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs">!</span>
        </div>
      )}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded bg-yellow-100 flex items-center justify-center">
          <svg
            className="w-5 h-5 text-yellow-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div className="font-semibold text-sm text-gray-800">Approval</div>
      </div>
      <div className="mt-2 text-xs font-medium text-gray-800">{data.title}</div>
      {data.approverRole && (
        <div className="mt-1 text-xs text-gray-500">Role: {data.approverRole}</div>
      )}
      {hasError && errorMessage && (
        <div className="mt-1 text-xs text-red-600 font-medium">{errorMessage}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
};

