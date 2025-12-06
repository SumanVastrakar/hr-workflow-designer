# HR Workflow Designer

A visual workflow designer built with React that lets HR teams create and test internal workflows like employee onboarding, leave approvals, and document verification processes. Think of it as a drag-and-drop tool where you can visually map out your HR processes and see how they execute.

## Architecture

The app follows a pretty straightforward React architecture with clear separation of concerns:

### Core Structure

- **Context Layer** (`WorkflowContext`): Centralized state management for the entire workflow. All nodes, edges, and selections live here, making it easy to access workflow data from any component.

- **Canvas Layer** (`WorkflowCanvas`): The main visual editor powered by React Flow. Handles all the drag-and-drop interactions, node rendering, and connection logic. This is where the magic happens visually.

- **Node System**: Each workflow step is a custom node type (Start, Task, Approval, Automated Step, End). Nodes are rendered as React components with their own styling and behavior. When you click a node, it opens a form panel.

- **Form System**: Dynamic forms that change based on the selected node type. Uses React Hook Form for validation and state management. The forms are pretty straightforward - just input fields that update the node data in real-time.

- **Validation Layer**: Runs validation checks whenever the workflow changes. Checks for things like "must have a start node", "must have an end node", "required fields are filled". Errors show up visually on the nodes themselves.

- **Simulation Engine**: The sandbox feature that actually runs through your workflow step-by-step. It does a BFS traversal starting from the start node and simulates each step with delays to make it feel realistic.

### Data Flow

1. User adds a node from sidebar → `addNode` in context → updates nodes array
2. User connects nodes → React Flow handles connection → `onConnect` updates edges
3. User clicks node → `onNodeClick` sets selected node → form panel renders
4. User edits form → `updateNodeData` updates node in context → canvas re-renders
5. User tests workflow → serializes nodes/edges → sends to mock API → displays results

### Tech Choices

- **React Flow**: Chose this because it handles all the complex graph rendering, edge connections, and canvas interactions out of the box. Would have taken weeks to build this from scratch.

- **React Hook Form**: Using this for forms because it's performant and handles validation nicely. The forms are pretty simple, but it keeps the code clean.

- **Context API**: Went with Context over Redux because the state isn't super complex and Context is simpler for this use case. All workflow state lives in one place.

- **TypeScript**: Full type safety because workflow data structures can get messy. Helps catch bugs early and makes the code more maintainable.

- **Tailwind CSS**: Fast styling without writing custom CSS. The UI is pretty straightforward, so utility classes work well here.

## How to Run

### Prerequisites

You'll need Node.js 18 or higher. That's it.

### Setup

```bash
# Navigate to the project directory
cd hr-workflow-designer

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will open at `http://localhost:5173`. Vite is pretty fast, so it should start up in a couple seconds.

### Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder. You can preview it with `npm run preview` if you want to test the production build locally.

## Design Decisions

### Why React Flow?

I evaluated a few options for the canvas (D3.js, Cytoscape, custom canvas) but React Flow was the clear winner. It's built specifically for React, has great TypeScript support, handles all the edge cases for node connections, and has a solid API. The alternative would have been building a custom canvas solution which would have taken way longer.

### Context vs Redux

Went with Context API because the state management needs are pretty simple - just nodes, edges, and selected node. Redux would have been overkill and added unnecessary complexity. If this grew to have user auth, multiple workflows, undo/redo, etc., then Redux might make sense.

### Mock API Layer

Built a mock API layer (`api.ts` and `mockData.ts`) that simulates real API calls with delays. This makes it easy to swap in real endpoints later - just change the functions in `api.ts` to make actual HTTP calls. The rest of the app doesn't care whether it's real or mock.

### Form Architecture

Each node type has its own form component. This keeps things modular - if you need to add a new field to approval nodes, you just edit `ApprovalNodeForm.tsx`. The `NodeFormPanel` acts as a router that renders the right form based on the selected node type.

### Validation Strategy

Validation runs on every workflow change using `useMemo` to avoid unnecessary recalculations. The validator checks structural requirements (start/end nodes) and field requirements (assignee, approver role, etc.). Errors are attached to nodes so they show up visually on the canvas.

### Node ID Generation

Using a timestamp + random string for node IDs. This ensures uniqueness and makes debugging easier since you can see when a node was created. In a real app with persistence, you'd probably want sequential IDs from the backend.

## What's Completed

### Core Features

✅ **All 5 node types** - Start, Task, Approval, Automated Step, and End nodes are fully implemented with custom styling and forms

✅ **Visual canvas** - Drag-and-drop interface with React Flow, including zoom, pan, minimap, and controls

✅ **Node management** - Add nodes from sidebar, connect them with edges, select and edit them, delete with keyboard or UI

✅ **Dynamic forms** - Each node type has its own form with validation. Forms update node data in real-time.

✅ **Workflow validation** - Checks for structural requirements (start/end nodes) and field requirements. Shows errors visually on nodes.

✅ **Workflow simulation** - Sandbox feature that runs through workflows step-by-step with execution logs. Uses BFS traversal to follow the workflow path.

✅ **Mock API integration** - Simulated endpoints for getting automations and running simulations. Easy to swap with real APIs.

✅ **Type safety** - Full TypeScript coverage with proper types for all node data structures

✅ **Responsive UI** - Clean interface with Tailwind CSS, proper spacing, and visual feedback

### Nice-to-Haves That Made It In

- Visual error indicators on nodes when validation fails
- Mini-map for navigating large workflows
- Node/edge counters in the canvas
- Status colors and icons in simulation logs
- Keyboard shortcuts for deletion

## What Would Be Added With More Time

### High Priority

**Export/Import Workflows** - Save workflows as JSON and load them back. This is pretty essential for a real product. Would need to handle versioning and backward compatibility.

**Undo/Redo** - History management so users can undo mistakes. Would need to track state changes and implement a command pattern or use a library like Immer.

**Real API Integration** - Connect to actual backend services. The mock layer is ready to swap out, but would need error handling, loading states, and retry logic.

**Workflow Persistence** - Save workflows to a database. Would need user accounts, workflow CRUD operations, and probably versioning.

**Better Validation** - More sophisticated checks like cycle detection (prevent circular workflows), orphaned node detection (nodes not reachable from start), and connection validation (e.g., end nodes shouldn't have outgoing edges).

### Medium Priority

**Node Templates** - Pre-configured node templates for common workflows. Like "Manager Approval" template that already has approver role set.

**Auto-layout** - Automatic node positioning algorithms (hierarchical, force-directed, etc.). Right now nodes are placed randomly which works but isn't ideal.

**Workflow Library** - Save common workflow patterns and reuse them. Like "Standard Onboarding" workflow that users can clone and customize.

**Advanced Node Styling** - Let users customize node colors, icons, and labels. Would need a settings panel and probably save preferences.

**Keyboard Shortcuts** - Power user features like Ctrl+Z for undo, Ctrl+D for duplicate, arrow keys for navigation, etc.

### Low Priority

**Node Version History** - Track changes to individual nodes over time. Probably overkill for most use cases.

**Multi-user Support** - User authentication, permissions, and collaboration features. Would need a full backend with auth.

**Workflow Analytics** - Track how often workflows are used, average execution time, etc. Would need telemetry and analytics infrastructure.

**Custom Node Types** - Let users define their own node types with custom fields. Would need a node type builder UI.

**Workflow Testing Suite** - More advanced testing features like test cases, assertions, and automated testing. The current simulation is pretty basic.

## Development Notes

- The app uses Vite for fast development and builds. Hot module replacement works great during development.

- React Flow handles all the complex graph math (edge routing, node positioning, etc.). We just need to provide the data and handle events.

- The validation runs on every change which might be overkill for large workflows, but it's fine for the current scale. Could optimize with debouncing if needed.

- The mock API simulates network delays (200-500ms) to make it feel realistic. Real APIs would probably be similar or slower.

- All node data is stored in the React Flow node's `data` property. This keeps everything in one place and makes serialization easy.

- The simulation uses BFS traversal which works for simple linear workflows. For parallel execution or conditional branching, would need a more sophisticated execution engine.

