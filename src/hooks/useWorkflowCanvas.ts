import { useCallback, useState } from 'react';
import { addEdge, useNodesState, useEdgesState } from 'reactflow';
import type { Node, Connection } from 'reactflow';
import type { WorkflowNodeData, NodeType } from '../types/workflow';
import { generateNodeId } from '../utils/workflowSerializer';

export const useWorkflowCanvas = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState<Node<WorkflowNodeData> | null>(null);

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges]
  );

  const addNode = useCallback(
    (type: NodeType, position: { x: number; y: number }) => {
      const id = generateNodeId(type);
      const baseData: Partial<WorkflowNodeData> = {
        id,
        type,
        title: `New ${type} node`,
      };

      let nodeData: WorkflowNodeData;
      switch (type) {
        case 'start':
          nodeData = { ...baseData, type: 'start', metadata: {} } as WorkflowNodeData;
          break;
        case 'task':
          nodeData = {
            ...baseData,
            type: 'task',
            assignee: '',
            description: '',
            customFields: {},
          } as WorkflowNodeData;
          break;
        case 'approval':
          nodeData = {
            ...baseData,
            type: 'approval',
            approverRole: '',
            autoApproveThreshold: undefined,
          } as WorkflowNodeData;
          break;
        case 'automatedStep':
          nodeData = {
            ...baseData,
            type: 'automatedStep',
            actionId: '',
            actionParams: {},
          } as WorkflowNodeData;
          break;
        case 'end':
          nodeData = {
            ...baseData,
            type: 'end',
            endMessage: '',
            summaryFlag: false,
          } as WorkflowNodeData;
          break;
        default:
          nodeData = baseData as WorkflowNodeData;
      }

      const newNode: Node<WorkflowNodeData> = {
        id,
        type,
        position,
        data: nodeData,
      };

      setNodes((nds) => [...nds, newNode]);
      setSelectedNode(newNode);
    },
    [setNodes]
  );

  const updateNodeData = useCallback(
    (nodeId: string, data: Partial<WorkflowNodeData>) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, ...data } }
            : node
        )
      );
      setSelectedNode((prev) => {
        if (prev && prev.id === nodeId) {
          return { ...prev, data: { ...prev.data, ...data } as WorkflowNodeData };
        }
        return prev;
      });
    },
    [setNodes]
  );

  const deleteNode = useCallback(
    (nodeId: string) => {
      setNodes((nds) => nds.filter((node) => node.id !== nodeId));
      setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
      if (selectedNode?.id === nodeId) {
        setSelectedNode(null);
      }
    },
    [setNodes, setEdges, selectedNode]
  );

  const deleteEdge = useCallback(
    (edgeId: string) => {
      setEdges((eds) => eds.filter((edge) => edge.id !== edgeId));
    },
    [setEdges]
  );

  const onNodeClick = useCallback((_event: React.MouseEvent, node: Node<WorkflowNodeData>) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return {
    nodes,
    edges,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    updateNodeData,
    deleteNode,
    deleteEdge,
    onNodeClick,
    onPaneClick,
    setNodes,
    setEdges,
  };
};

