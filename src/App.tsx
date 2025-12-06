import { ReactFlowProvider } from 'reactflow';
import { WorkflowProvider } from './contexts/WorkflowContext';
import { WorkflowCanvas } from './components/canvas/WorkflowCanvas';
import { NodeSidebar } from './components/canvas/NodeSidebar';
import { NodeFormPanel } from './components/forms/NodeFormPanel';
import { WorkflowSandbox } from './components/sandbox/WorkflowSandbox';
import 'reactflow/dist/style.css';

function App() {
  return (
    <WorkflowProvider>
      <ReactFlowProvider>
        <div className="h-screen w-screen flex flex-col bg-gray-100">
          <header className="bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
            <h1 className="text-2xl font-bold text-gray-800">HR Workflow Designer</h1>
            <p className="text-sm text-gray-600 mt-1">
              Design and test internal workflows for onboarding, leave approval, and more
            </p>
          </header>
          <div className="flex-1 flex overflow-hidden">
            <NodeSidebar />
            <div className="flex-1 relative">
              <WorkflowCanvas />
            </div>
            <NodeFormPanel />
          </div>
          <WorkflowSandbox />
        </div>
      </ReactFlowProvider>
    </WorkflowProvider>
  );
}

export default App;
