import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import type { StartNodeData } from '../../types/workflow';

export const StartNode = ({ data, selected }: NodeProps<StartNodeData>) => {
  return (
    <div
      className={`px-4 py-3 shadow-lg rounded-lg border-2 min-w-[150px] ${
        selected
          ? 'border-blue-500 bg-blue-50'
          : 'border-green-500 bg-white'
      }`}
    >
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
        <div className="font-semibold text-sm text-gray-800">Start</div>
      </div>
      <div className="mt-2 text-xs text-gray-600">{data.title}</div>
      <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
    </div>
  );
};

