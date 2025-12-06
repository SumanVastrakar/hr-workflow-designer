# Comprehensive Guide: HR Workflow Designer

## 📚 Table of Contents
1. [Core Concepts](#core-concepts)
2. [Component Architecture](#component-architecture)
3. [Hooks & Utilities](#hooks--utilities)
4. [Services & API](#services--api)
5. [Type System](#type-system)
6. [Data Flow](#data-flow)

---

## 🎯 Core Concepts

### **Nodes**
**What are Nodes?**
Nodes are the building blocks of a workflow. Each node represents a step or action in the workflow process.

**Node Types:**
1. **Start Node** (`start`)
   - Entry point of the workflow
   - Only one start node allowed
   - Has only output connections (source handles)
   - Color: Green

2. **Task Node** (`task`)
   - Represents a human task assignment
   - Requires: `assignee` (who will do the task)
   - Optional: `description`, `dueDate`, `customFields`
   - Has both input and output connections
   - Color: Blue

3. **Approval Node** (`approval`)
   - Represents a manager/HR approval step
   - Requires: `approverRole` (who can approve)
   - Optional: `autoApproveThreshold` (auto-approve if threshold met)
   - Has both input and output connections
   - Color: Yellow

4. **Automated Step Node** (`automatedStep`)
   - Represents a system-triggered automated action
   - Requires: `actionId` (which automation to run)
   - Optional: `actionParams` (parameters for the automation)
   - Has both input and output connections
   - Color: Purple

5. **End Node** (`end`)
   - Exit point of the workflow
   - Requires: `summaryFlag` (whether to show summary)
   - Optional: `endMessage` (completion message)
   - Has only input connections (target handles)
   - Color: Red

### **Edges**
**What are Edges?**
Edges are the connections between nodes. They represent the flow of the workflow - showing which step comes after which.

**Edge Properties:**
- `source`: ID of the node where the edge starts
- `target`: ID of the node where the edge ends
- `id`: Unique identifier for the edge

**Example Flow:**
```
Start → Task → Approval → Automated Step → End
```

### **Workflow Graph**
A workflow graph is the complete representation of a workflow, consisting of:
- **Nodes**: All the steps in the workflow
- **Edges**: All the connections between nodes

```typescript
interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: Edge[];
}
```

---

## 🏗️ Component Architecture

### **1. App.tsx** (Root Component)
**Purpose:** Main application entry point that sets up the layout and providers.

**Structure:**
```
App
├── WorkflowProvider (Context)
│   └── ReactFlowProvider
│       ├── Header
│       ├── Main Layout
│       │   ├── NodeSidebar (Left)
│       │   ├── WorkflowCanvas (Center)
│       │   └── NodeFormPanel (Right)
│       └── WorkflowSandbox (Bottom Right Button)
```

**Key Features:**
- Wraps app in `WorkflowProvider` for state management
- Wraps in `ReactFlowProvider` for React Flow functionality
- Three-panel layout: Sidebar, Canvas, Form Panel

---

### **2. WorkflowContext.tsx** (State Management)
**Purpose:** Provides global state management for the entire workflow application.

**Exported Values:**
- `nodes`: Array of all workflow nodes
- `edges`: Array of all connections between nodes
- `selectedNode`: Currently selected node (or null)
- `onNodesChange`: Handler for node changes (drag, delete, etc.)
- `onEdgesChange`: Handler for edge changes
- `onConnect`: Handler for creating new connections
- `addNode`: Function to add a new node
- `updateNodeData`: Function to update node properties
- `deleteNode`: Function to remove a node
- `deleteEdge`: Function to remove a connection
- `onNodeClick`: Handler for clicking a node
- `onPaneClick`: Handler for clicking empty canvas
- `setNodes`: Direct setter for nodes (advanced)
- `setEdges`: Direct setter for edges (advanced)

**Usage:**
```typescript
const { nodes, addNode, selectedNode } = useWorkflow();
```

---

### **3. WorkflowCanvas.tsx** (Main Canvas)
**Purpose:** The visual canvas where users design workflows by placing and connecting nodes.

**Features:**
- Displays all nodes and edges visually
- Handles node selection
- Shows validation errors on nodes
- Keyboard shortcuts (Delete/Backspace to remove nodes)
- React Flow features:
  - Background grid
  - Zoom controls
  - Mini map
  - Node counter panel

**Methods:**
- `handleNodeClick`: Selects a node when clicked
- `handlePaneClick`: Deselects when clicking empty space
- `handleDelete`: Deletes selected node on Delete/Backspace key

**Node Types Registered:**
- `start` → StartNode component
- `task` → TaskNode component
- `approval` → ApprovalNode component
- `automatedStep` → AutomatedStepNode component
- `end` → EndNode component

---

### **4. NodeSidebar.tsx** (Node Palette)
**Purpose:** Left sidebar that displays available node types for adding to the canvas.

**Features:**
- Shows 5 node types with icons and descriptions
- Clicking a node type adds it to the canvas
- Each node type has:
  - Icon
  - Label
  - Description
  - Color theme

**Node Templates:**
1. Start (●) - Green
2. Task (📋) - Blue
3. Approval (✓) - Yellow
4. Automated (⚡) - Purple
5. End (●) - Red

**Methods:**
- `handleNodeClick(type)`: Adds a new node of the specified type at a random position

---

### **5. NodeFormPanel.tsx** (Property Editor)
**Purpose:** Right sidebar that shows a form to edit the selected node's properties.

**Features:**
- Only visible when a node is selected
- Shows different forms based on node type:
  - `StartNodeForm` for start nodes
  - `TaskNodeForm` for task nodes
  - `ApprovalNodeForm` for approval nodes
  - `AutomatedStepNodeForm` for automated step nodes
  - `EndNodeForm` for end nodes

**Methods:**
- `handleSubmit(data)`: Updates the selected node with new data
- `renderForm()`: Renders the appropriate form based on node type

---

### **6. Node Components** (Visual Representations)
**Location:** `src/components/nodes/`

Each node type has its own React component that defines how it looks on the canvas:

#### **StartNode.tsx**
- Green circular indicator
- "Start" label
- Title display
- Output handle (bottom) only

#### **TaskNode.tsx**
- Blue background with clipboard icon
- Shows title and assignee
- Displays validation errors if any
- Input handle (top) and output handle (bottom)

#### **ApprovalNode.tsx**
- Yellow background with checkmark icon
- Shows approver role
- Input and output handles

#### **AutomatedStepNode.tsx**
- Purple background with lightning icon
- Shows action name
- Input and output handles

#### **EndNode.tsx**
- Red circular indicator
- "End" label
- Input handle (top) only

**Common Features:**
- All nodes use React Flow's `Handle` component for connections
- Visual feedback when selected (blue border)
- Error states (red border when validation fails)

---

### **7. Form Components** (Property Editors)
**Location:** `src/components/forms/`

Each node type has a corresponding form component:

#### **StartNodeForm.tsx**
- Title input
- Metadata key-value pairs

#### **TaskNodeForm.tsx**
- Title (required)
- Description
- Assignee (required)
- Due date
- Custom fields (key-value pairs)

#### **ApprovalNodeForm.tsx**
- Title
- Approver role (required)
- Auto-approve threshold

#### **AutomatedStepNodeForm.tsx**
- Title
- Action selection (dropdown from API)
- Action parameters (dynamic based on selected action)

#### **EndNodeForm.tsx**
- Title
- End message
- Summary flag (checkbox)

**Common Features:**
- Uses `react-hook-form` for form management
- Validation with error messages
- "Save Changes" button to update node

---

### **8. WorkflowSandbox.tsx** (Testing Panel)
**Purpose:** Modal panel for testing and simulating workflow execution.

**Features:**
- Validation status display
- "Run Simulation" button
- Execution log showing:
  - Step number
  - Node ID and type
  - Status (pending/running/completed/failed)
  - Message
  - Timestamp
- Error display if simulation fails

**Methods:**
- `handleTestWorkflow()`: Serializes workflow and runs simulation
- `getStatusColor(status)`: Returns color class for status
- `getStatusIcon(status)`: Returns icon for status

**Workflow:**
1. Validates workflow structure
2. Serializes nodes and edges
3. Calls API simulation
4. Displays step-by-step execution log

---

## 🪝 Hooks & Utilities

### **1. useWorkflowCanvas.ts** (Main Hook)
**Purpose:** Core hook managing all workflow state and operations.

**State:**
- `nodes`: Array of workflow nodes
- `edges`: Array of connections
- `selectedNode`: Currently selected node

**Methods:**

#### `addNode(type, position)`
- Creates a new node of specified type
- Generates unique ID
- Sets default properties based on node type
- Adds to canvas and selects it

#### `updateNodeData(nodeId, data)`
- Updates properties of a specific node
- Merges new data with existing data
- Updates selected node if it's the one being edited

#### `deleteNode(nodeId)`
- Removes node from canvas
- Also removes all connected edges
- Clears selection if deleted node was selected

#### `deleteEdge(edgeId)`
- Removes a connection between nodes

#### `onConnect(params)`
- Called when user creates a new connection
- Adds edge to the edges array

#### `onNodeClick(event, node)`
- Sets the clicked node as selected

#### `onPaneClick()`
- Clears selection when clicking empty canvas

---

### **2. useWorkflowValidation.ts** (Validation Hook)
**Purpose:** Validates workflow structure and node properties.

**Returns:**
- `validationResult`: Complete validation result
- `getNodeErrors(nodeId)`: Get errors for specific node
- `isValid`: Boolean indicating if workflow is valid
- `errors`: Array of all validation errors

**Validation Rules:**
1. Must have exactly one Start node
2. Must have at least one End node
3. Task nodes must have assignee
4. Approval nodes must have approverRole
5. Automated step nodes must have actionId

---

### **3. workflowSerializer.ts** (Serialization Utilities)

#### `serializeWorkflow(nodes, edges)`
**Purpose:** Converts React Flow format to WorkflowGraph format.

**Input:**
- `nodes`: React Flow Node array
- `edges`: React Flow Edge array

**Output:**
- `WorkflowGraph`: Standardized workflow format

**Why needed?**
React Flow uses its own node/edge format. This function converts it to the application's standard format for API calls and simulation.

#### `generateNodeId(type)`
**Purpose:** Generates unique IDs for new nodes.

**Format:** `{type}_{timestamp}_{randomString}`
**Example:** `task_1704123456789_k3j9x2m`

---

### **4. validators.ts** (Validation Logic)

#### `validateWorkflow(nodes)`
**Purpose:** Validates the entire workflow structure.

**Checks:**
1. Start node count (must be exactly 1)
2. End node count (must be at least 1)
3. Required fields for each node type:
   - Task: assignee
   - Approval: approverRole
   - Automated Step: actionId

**Returns:**
```typescript
{
  isValid: boolean,
  errors: ValidationError[]
}
```

---

## 🔌 Services & API

### **1. api.ts** (API Service)
**Purpose:** Handles all API communication (currently mocked).

**Methods:**

#### `getAutomations()`
- Fetches available automation actions
- Returns: `AutomationAction[]`
- Used by: AutomatedStepNodeForm to populate action dropdown

#### `simulateWorkflowExecution(workflow)`
- Simulates workflow execution
- Input: `WorkflowGraph`
- Returns: `SimulationResult` with execution steps
- Used by: WorkflowSandbox

**Note:** Currently uses mock data, but structured for real API integration.

---

### **2. mockData.ts** (Mock Data & Simulation)

#### `mockAutomations`
Predefined automation actions:
- Send Email
- Generate Document
- Create Calendar Event
- Update HR System
- Send Slack Notification

#### `simulateWorkflow(workflow)`
**Purpose:** Simulates workflow execution with BFS traversal.

**Process:**
1. Validates workflow structure
2. Builds adjacency map from edges
3. Finds start node
4. Performs BFS traversal:
   - Marks each node as "running"
   - Simulates processing delay
   - Marks as "completed"
   - Adds connected nodes to queue
5. Detects orphaned nodes (unreachable from start)
6. Returns execution log

**Returns:**
```typescript
{
  success: boolean,
  steps: SimulationStep[],
  errors?: string[]
}
```

---

## 📊 Type System

### **Core Types**

#### `NodeType`
```typescript
type NodeType = 'start' | 'task' | 'approval' | 'automatedStep' | 'end';
```

#### `BaseNodeData`
Base properties all nodes share:
- `id`: Unique identifier
- `type`: Node type
- `title`: Display title
- `label?`: Optional label

#### `WorkflowNodeData`
Union type of all possible node data types:
- `StartNodeData`
- `TaskNodeData`
- `ApprovalNodeData`
- `AutomatedStepNodeData`
- `EndNodeData`

#### `WorkflowNode`
React Flow Node with WorkflowNodeData:
```typescript
type WorkflowNode = Node<WorkflowNodeData>;
```

#### `WorkflowGraph`
Complete workflow representation:
```typescript
interface WorkflowGraph {
  nodes: WorkflowNode[];
  edges: Edge[];
}
```

#### `AutomationAction`
Available automation:
```typescript
interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}
```

#### `SimulationStep`
Single step in execution:
```typescript
interface SimulationStep {
  step: number;
  nodeId: string;
  nodeType: NodeType;
  status: 'pending' | 'running' | 'completed' | 'failed';
  message: string;
  timestamp: string;
}
```

#### `SimulationResult`
Complete simulation output:
```typescript
interface SimulationResult {
  success: boolean;
  steps: SimulationStep[];
  errors?: string[];
}
```

#### `ValidationError`
Single validation error:
```typescript
interface ValidationError {
  nodeId?: string;
  message: string;
  type: 'error' | 'warning';
}
```

#### `ValidationResult`
Complete validation output:
```typescript
interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
```

---

## 🔄 Data Flow

### **Adding a Node:**
1. User clicks node type in `NodeSidebar`
2. `handleNodeClick(type)` called
3. Calls `addNode(type, position)` from context
4. `useWorkflowCanvas.addNode()`:
   - Generates unique ID
   - Creates node data based on type
   - Creates React Flow node object
   - Adds to nodes array
   - Sets as selected
5. `WorkflowCanvas` re-renders with new node
6. Node appears on canvas

### **Editing a Node:**
1. User clicks node on canvas
2. `onNodeClick` sets node as selected
3. `NodeFormPanel` shows appropriate form
4. User fills form and clicks "Save"
5. Form calls `updateNodeData(nodeId, data)`
6. Node data updated in state
7. Canvas re-renders with updated node

### **Connecting Nodes:**
1. User drags from output handle to input handle
2. React Flow calls `onConnect(params)`
3. `useWorkflowCanvas.onConnect()` adds edge
4. Edge appears on canvas

### **Running Simulation:**
1. User clicks "Test Workflow" in `WorkflowSandbox`
2. Validation runs via `useWorkflowValidation`
3. If valid, `serializeWorkflow()` converts to `WorkflowGraph`
4. `simulateWorkflowExecution()` called
5. Mock simulation runs (BFS traversal)
6. Results displayed as step-by-step log

### **Validation Flow:**
1. `useWorkflowValidation` hook watches nodes
2. `validateWorkflow()` runs on node changes
3. Errors attached to nodes via `nodesWithErrors`
4. Nodes display error indicators
5. `WorkflowSandbox` shows validation status

---

## 🎨 Visual Concepts

### **Handles**
Small circular connection points on nodes:
- **Source Handle**: Output connection (bottom of node)
- **Target Handle**: Input connection (top of node)
- Dragging from source to target creates an edge

### **Node States**
- **Default**: White background, colored border
- **Selected**: Blue background, blue border
- **Error**: Red background, red border, error icon

### **Edge States**
- **Default**: Gray line with arrow
- **Selected**: Blue line (when edge is clicked)

### **Canvas Features**
- **Background**: Grid pattern for alignment
- **Controls**: Zoom in/out, fit view, etc.
- **Mini Map**: Small overview in corner
- **Panel**: Shows node and edge counts

---

## 🔑 Key Methods Summary

### **State Management**
- `addNode(type, position)` - Add new node
- `updateNodeData(nodeId, data)` - Update node properties
- `deleteNode(nodeId)` - Remove node
- `deleteEdge(edgeId)` - Remove connection
- `onConnect(params)` - Create connection
- `onNodeClick(event, node)` - Select node
- `onPaneClick()` - Deselect

### **Validation**
- `validateWorkflow(nodes)` - Validate entire workflow
- `getNodeErrors(nodeId)` - Get errors for node

### **Serialization**
- `serializeWorkflow(nodes, edges)` - Convert to API format
- `generateNodeId(type)` - Generate unique ID

### **API**
- `getAutomations()` - Fetch automation actions
- `simulateWorkflowExecution(workflow)` - Run simulation

---

## 📝 Example Workflow

**Onboarding Workflow:**
```
Start
  ↓
Task: "Send Welcome Email" (assignee: HR)
  ↓
Automated: "Create Calendar Event" (for orientation)
  ↓
Task: "Complete Onboarding Form" (assignee: New Employee)
  ↓
Approval: "Manager Approval" (approverRole: Manager)
  ↓
Automated: "Update HR System" (mark as onboarded)
  ↓
End
```

This workflow demonstrates:
- Start and End nodes
- Human tasks with assignees
- Automated steps
- Approval gates
- Sequential flow

---

## 🚀 Getting Started Tips

1. **Start with Start Node**: Always begin by adding a Start node
2. **Connect Sequentially**: Drag from bottom handle to top handle of next node
3. **Fill Required Fields**: Task nodes need assignees, Approval nodes need roles
4. **Validate Before Testing**: Check validation status before running simulation
5. **Use Custom Fields**: Add metadata to nodes via custom fields
6. **Test Regularly**: Use WorkflowSandbox to test workflow as you build

---

This guide covers all components, methods, and concepts in the HR Workflow Designer application!

