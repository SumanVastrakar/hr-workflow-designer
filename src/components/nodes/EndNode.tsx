import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { EndNodeData } from '../../types/workflow';

export const EndNode = ({ data, selected }: NodeProps<EndNodeData>) => {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[150px] ${
        selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-red-500 bg-white'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="font-semibold text-sm text-gray-800">End</div>
      </div>
      <div className="mt-2 text-xs text-gray-600">{data.title}</div>
      {data.endMessage && (
        <div className="mt-1 text-xs text-gray-500">{data.endMessage}</div>
      )}
      <Handle type="target" position={Position.Top} className="w-3 h-3" />
    </div>
  );
};

