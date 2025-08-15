# Chatbot Flow Builder

A React TypeScript application for building conversational flows using a visual node-based editor powered by React Flow.

## Features

- **Visual Flow Editor**: Drag-and-drop interface for creating chatbot conversation flows
- **React Flow Integration**: Utilizing React Flow for professional node-based editing experience
- **TypeScript Support**: Full TypeScript integration for type safety and better development experience
- **Modern Development**: Built with Vite for fast development and optimized builds

## Project Setup

This project uses:

- **React 18** with TypeScript
- **React Flow** for the node-based visual editor
- **Vite** for build tooling and development server

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Features Implemented

### Step 1: Minimal React Flow Instance ✅

- ✅ TypeScript configuration
- ✅ React Flow installation and import
- ✅ Empty nodes and edges initialization
- ✅ ReactFlow component with:
  - ✅ Background grid
  - ✅ Controls (zoom, fit view)
  - ✅ MiniMap for navigation
- ✅ State management with useNodesState and useEdgesState
- ✅ Connection handlers (onNodesChange, onEdgesChange, onConnect)
- ✅ Full viewport canvas styling
- ✅ Comprehensive inline comments

### Step 2: NodesPanel Component ✅

- ✅ Created NodesPanel component with TypeScript
- ✅ Configured available node types array: `[{ type: 'text', label: 'Text Message' }]`
- ✅ Implemented draggable node items with proper drag handlers
- ✅ Added onDragStart functionality to set node type in event.dataTransfer
- ✅ Positioned panel on the left side of the screen (250px width)
- ✅ Integrated NodesPanel into App.tsx (always visible)
- ✅ Added comprehensive inline comments explaining functionality
- ✅ Responsive CSS styling with hover and active states
- ✅ Updated layout to account for panel positioning

### Step 3: Drag-and-Drop Support ✅

- ✅ Implemented onDragOver handler to prevent default behavior
- ✅ Implemented onDrop handler to read node type from dataTransfer
- ✅ Added node creation logic with unique ID generation
- ✅ Implemented screen-to-flow coordinate conversion using useReactFlow
- ✅ Created new node objects with structure: `{ id, type, position, data }`
- ✅ Added nodes to state using setNodes with proper state update
- ✅ Created custom TextNode component for 'text' node type
- ✅ Configured nodeTypes mapping for React Flow
- ✅ Wrapped app with ReactFlowProvider for context access
- ✅ Added comprehensive inline comments for all drag-drop logic
- ✅ Custom TextNode styling with handles for connections

### Step 4: Enhanced TextNode Component ✅

- ✅ Updated TextNode to use all React Flow props: id, data, selected
- ✅ Displays data.text in a professionally styled box
- ✅ Added target handle at top (type="target", position=Position.Top)
- ✅ Added source handle at bottom (type="source", position=Position.Bottom)
- ✅ Enhanced styling with selected state visual feedback
- ✅ Added node ID display for debugging purposes
- ✅ Properly exported and registered in App.tsx via nodeTypes={{ text: TextNode }}
- ✅ Comprehensive inline comments explaining all props and functionality
- ✅ Clear visual distinction with icon, title, and content sections

### Step 5: Edge Connection Restrictions ✅

- ✅ Implemented edge validation in onConnect handler
- ✅ Restricts each source handle to maximum one outgoing edge
- ✅ Checks existing edges before allowing new connections
- ✅ Uses edge.source and edge.sourceHandle for precise matching
- ✅ Early return prevents duplicate connections from same source
- ✅ Console logging for debugging rejected connections
- ✅ Updated dependency array to include edges state
- ✅ Comprehensive inline comments explaining restriction logic

### Step 6: SettingsPanel Component ✅

- ✅ Created SettingsPanel component for editing selected node properties
- ✅ Shows only when a node is selected (replaces NodesPanel)
- ✅ Text input bound to selectedNode.data.text with live updates
- ✅ onChange handler updates selected node's text in real-time
- ✅ Panel positioned on left side, replacing NodesPanel when active
- ✅ Node selection via onNodeClick handler
- ✅ Background click (onPaneClick) deselects node and closes panel
- ✅ Close button for manual panel dismissal
- ✅ Displays node information (ID, type) for context
- ✅ Responsive design with smooth animations
- ✅ Comprehensive inline comments explaining all functionality

### Step 7: Save Button with Validation ✅

- ✅ Save button positioned in top-right corner with modern styling
- ✅ Flow validation logic to ensure proper structure
- ✅ Finds all nodes with no outgoing edges (end nodes)
- ✅ Validates exactly one end node exists for proper flow structure
- ✅ Shows error alert if more than one end node found
- ✅ Shows error alert if no end nodes found (circular flow)
- ✅ Logs flow data to console when validation passes: `{ nodes, edges }`
- ✅ Success confirmation message after successful save
- ✅ Hover and active states for better user interaction
- ✅ Comprehensive inline comments explaining validation logic

## Technical Details

The application implements a full drag-and-drop chatbot flow builder with React Flow:

### Core React Flow Features:

- **Node Management**: Using React Flow's `useNodesState` hook with live editing capabilities
- **Edge Management**: Using React Flow's `useEdgesState` hook with connection restrictions
- **Connection Handling**: Enhanced `onConnect` with source handle validation and edge limits
- **Node Selection**: Interactive selection with onNodeClick and onPaneClick handlers
- **UI Components**: Controls for zoom/pan, MiniMap for overview, Background for visual grid
- **TypeScript**: Proper type imports and strict type checking

### NodesPanel Features:

- **Drag & Drop**: HTML5 drag API implementation with dataTransfer
- **Node Types Configuration**: Extensible array structure for defining available nodes
- **Visual Design**: Dark theme with smooth hover transitions
- **Layout Integration**: Fixed positioning with canvas offset accommodation

### SettingsPanel Features:

- **Dynamic Panel Switching**: Replaces NodesPanel when node is selected
- **Live Text Editing**: Real-time updates to node data via textarea input
- **Node Information Display**: Shows node ID and type for context
- **Interactive Controls**: Close button and background click to dismiss
- **Visual Polish**: Smooth slide-in animation and professional styling

### Drag-and-Drop System:

- **Screen Coordinate Conversion**: Uses `screenToFlowPosition` for accurate placement
- **Data Transfer Protocol**: Node type passed via `event.dataTransfer`
- **Dynamic Node Creation**: Unique ID generation and proper state management
- **Custom Node Components**: TextNode component with connection handles
- **Context Management**: ReactFlowProvider wrapper for hook access

## Development Notes

The project is configured with:

- Strict TypeScript compilation
- Optimized Vite build configuration
- React Flow's required CSS imports
- Responsive design for full viewport utilization
  ],
  languageOptions: {
  parserOptions: {
  project: ['./tsconfig.node.json', './tsconfig.app.json'],
  tsconfigRootDir: import.meta.dirname,
  },
  // other options...
  },
  },
  ])

````

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
````
