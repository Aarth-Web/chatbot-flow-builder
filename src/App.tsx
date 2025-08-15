/**
 * App.tsx - Main Chatbot Flow Builder Application
 *
 * This is the root component that orchestrates the entire chatbot flow builder.
 * It manages the React Flow canvas, drag-and-drop functionality, node selection,
 * and flow validation. The component is designed to be extensible and follows
 * the configuration defined in flowConfig.ts.
 *
 * Key Features:
 * - Visual node-based flow editor using React Flow
 * - Drag-and-drop node creation from side panel
 * - Real-time node editing with settings panel
 * - Flow validation on save with configurable rules
 * - Edge connection restrictions (one outgoing edge per node)
 *
 * Architecture:
 * - Uses React Flow's built-in state management hooks
 * - Implements HTML5 drag-and-drop API for node creation
 * - Centralized configuration through flowConfig.ts
 * - Modular component structure for maintainability
 *
 * Component Structure:
 * - App: Root wrapper with ReactFlowProvider
 * - Flow: Main canvas component with state management
 * - NodesPanel: Left sidebar for draggable node types
 * - SettingsPanel: Right sidebar for editing selected nodes
 * - TextNode: Custom node component for text messages
 */

import { useCallback, useState } from "react";
import type { DragEvent } from "react";
// Import React Flow components and hooks for building node-based interfaces
import {
  ReactFlow,
  ReactFlowProvider,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  ConnectionMode,
  useReactFlow,
  type Node,
  type Edge,
  type Connection,
} from "reactflow";

// Import React Flow's default styles - required for proper rendering
import "reactflow/dist/style.css";

// Import our custom styles for the app
import "./App.css";

// Import the NodesPanel component for draggable node types
import NodesPanel from "./NodesPanel";

// Import the SettingsPanel component for editing selected nodes
import SettingsPanel from "./SettingsPanel";

// Import custom node components
import TextNode from "./TextNode";

// Import configuration constants for better organization and extensibility
import { defaultNodeData, flowValidation, uiConfig } from "./flowConfig";

// Define initial empty nodes array - nodes represent the flowchart elements
const initialNodes: Node[] = [];

// Define initial empty edges array - edges represent connections between nodes
const initialEdges: Edge[] = [];

// Define custom node types mapping - tells React Flow which component to render for each node type
// This is easily extensible - add new node types here as you create new components
const nodeTypes = {
  text: TextNode, // 'text' type nodes will render using the TextNode component
  // Future node types can be easily added here:
  // choice: ChoiceNode,
  // api: ApiNode,
  // condition: ConditionNode
};

// Flow component - Contains the main React Flow logic
// This component uses useReactFlow hook, so it must be inside ReactFlowProvider
function Flow() {
  // useNodesState: React Flow hook for managing nodes state with built-in helper functions
  // nodes: current array of nodes, setNodes: function to update nodes, onNodesChange: handler for node updates
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);

  // useEdgesState: React Flow hook for managing edges state with built-in helper functions
  // edges: current array of edges, setEdges: function to update edges, onEdgesChange: handler for edge updates
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // useState: Track the currently selected node for the settings panel
  // selectedNode: currently selected node object, null if none selected
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  // useReactFlow: Hook to access React Flow instance for screen-to-flow coordinate conversion
  const { screenToFlowPosition } = useReactFlow();

  // onConnect: Callback function that handles new connections between nodes
  // Restricts each source handle to have at most one outgoing edge
  // useCallback prevents unnecessary re-renders by memoizing the function
  const onConnect = useCallback(
    (params: Connection) => {
      // Check if there's already an edge from the same source
      // This enforces the rule: one source handle = one outgoing connection maximum
      const existingEdgeFromSource = edges.find(
        (edge) =>
          edge.source === params.source &&
          edge.sourceHandle === params.sourceHandle
      );

      // If an edge already exists from this source handle, don't add a new one
      if (existingEdgeFromSource) {
        console.log(
          "Connection rejected: Source handle already has an outgoing edge"
        );
        return; // Early return prevents adding the new edge
      }

      // If no existing edge found, add the new edge using React Flow's addEdge helper
      // addEdge: utility function that creates a new edge from connection parameters
      setEdges((eds) => addEdge(params, eds));
    },
    [setEdges, edges] // Include edges in dependency array since we're reading from it
  );

  // onNodeClick: Handler for when a node is clicked/selected
  // Updates the selectedNode state to show the SettingsPanel
  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setSelectedNode(node);
    },
    [setSelectedNode]
  );

  // onNodeUpdate: Handler for updating a node's text data
  // Called from SettingsPanel when user changes the text input
  const onNodeUpdate = useCallback(
    (nodeId: string, newText: string) => {
      setNodes((nds) =>
        nds.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, text: newText } }
            : node
        )
      );
    },
    [setNodes]
  );

  // onCloseSettings: Handler for closing the settings panel
  // Sets selectedNode back to null to show NodesPanel instead
  const onCloseSettings = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  // onPaneClick: Handler for when the background canvas is clicked
  // Deselects any selected node to close the settings panel
  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  // onSave: Handler for saving the flow with validation
  // Validates flow structure using configuration from flowConfig.ts
  const onSave = useCallback(() => {
    // Find all nodes that have no outgoing edges (potential end nodes)
    const nodesWithoutOutgoingEdges = nodes.filter((node) => {
      // Check if this node has any outgoing edges
      const hasOutgoingEdge = edges.some((edge) => edge.source === node.id);
      return !hasOutgoingEdge;
    });

    // Validation: Flow should have exactly the configured number of end nodes
    if (nodesWithoutOutgoingEdges.length > flowValidation.maxEndNodes) {
      // Show error if too many end nodes found
      alert(
        `Error: Flow has ${nodesWithoutOutgoingEdges.length} end nodes. ` +
          `A valid flow should have at most ${flowValidation.maxEndNodes} end node(s).`
      );
      return;
    }

    if (
      nodesWithoutOutgoingEdges.length < flowValidation.minEndNodes &&
      nodes.length > 0
    ) {
      // Show error if too few end nodes found
      alert(
        `Error: Flow has ${nodesWithoutOutgoingEdges.length} end nodes. ` +
          `A valid flow should have at least ${flowValidation.minEndNodes} end node(s).`
      );
      return;
    }

    // Check if empty flow is allowed
    if (nodes.length === 0 && !flowValidation.allowEmptyFlow) {
      alert("Error: Empty flows are not allowed.");
      return;
    }

    // If validation passes, log the flow data
    console.log("Flow saved successfully:", { nodes, edges });

    // Optional: Show success message
    alert("Flow saved successfully! Check console for details.");
  }, [nodes, edges]); // onDragOver: Handler for when dragging over the canvas
  // Prevents the default behavior to allow dropping
  const onDragOver = useCallback((event: DragEvent) => {
    event.preventDefault();
    // Set dropEffect to indicate this is a move operation
    event.dataTransfer.dropEffect = "move";
  }, []);

  // onDrop: Handler for when dropping a node onto the canvas
  // Reads the node type from dataTransfer and creates a new node
  const onDrop = useCallback(
    (event: DragEvent) => {
      event.preventDefault();

      // Get the node type from the drag data (set in NodesPanel)
      const nodeType = event.dataTransfer.getData("application/reactflow");

      // Check if nodeType exists and is not empty
      if (typeof nodeType === "undefined" || !nodeType) {
        return;
      }

      // Convert screen coordinates to flow coordinates
      // This accounts for zoom level and pan position
      const position = screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      // Generate a unique ID for the new node
      const nodeId = `${nodeType}-${Date.now()}`;

      // Create a new node object with the required properties
      const newNode: Node = {
        id: nodeId,
        type: nodeType, // 'text' in our case
        position, // { x, y } position on the canvas
        data: {
          text: defaultNodeData.text, // Use default text from configuration
        },
      };

      // Add the new node to the nodes state
      // This will trigger a re-render and display the node on canvas
      setNodes((nds) => nds.concat(newNode));
    },
    [screenToFlowPosition, setNodes]
  );

  return (
    // Main container div that fills the entire viewport
    // Uses configuration values for consistent theming and z-index management
    <div
      style={{
        width: "100vw",
        height: "100vh",
      }}
    >
      {/* Conditionally render NodesPanel or SettingsPanel based on selection */}
      {selectedNode ? (
        // SettingsPanel: Shows when a node is selected for editing
        <SettingsPanel
          selectedNode={selectedNode}
          onNodeUpdate={onNodeUpdate}
          onClose={onCloseSettings}
        />
      ) : (
        // NodesPanel: Shows when no node is selected for adding new nodes
        <NodesPanel />
      )}

      {/* Save button positioned in top-right corner */}
      {/* Z-index value comes from uiConfig for consistent layering */}
      <button
        className="save-button"
        onClick={onSave}
        title="Save flow - validates flow structure based on configuration"
        style={{ zIndex: uiConfig.zIndex.saveButton }}
      >
        💾 Save Flow
      </button>

      {/* ReactFlow component - the main canvas for the flow builder */}
      <ReactFlow
        // Pass nodes and their change handler for state management
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        // Node interaction handlers
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        // Custom node types - tells React Flow which component to render for each node type
        nodeTypes={nodeTypes}
        // Drag and drop handlers for creating nodes from the panel
        onDragOver={onDragOver}
        onDrop={onDrop}
        // ConnectionMode.Loose allows connections to be made more easily
        connectionMode={ConnectionMode.Loose}
        // Enable viewport panning and zooming
        panOnDrag={true}
        zoomOnScroll={true}
        zoomOnPinch={true}
        // Fit the view to show all nodes when the component mounts
        fitView
      >
        {/* Controls component - adds zoom, fit view, and other control buttons */}
        <Controls />

        {/* MiniMap component - shows a small overview of the entire flow */}
        <MiniMap />

        {/* Background component - adds a grid pattern to the canvas */}
        <Background />
      </ReactFlow>
    </div>
  );
}

// App component - Main application wrapper with ReactFlowProvider
function App() {
  return (
    // ReactFlowProvider: Provides React Flow context to child components
    // This is required when using hooks like useReactFlow
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  );
}

export default App;
