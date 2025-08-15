import type { DragEvent } from "react";
import "./NodesPanel.css";
import { availableNodes, type NodeTypeConfig } from "./flowConfig";

// NodesPanel component - renders a sidebar with draggable node types
// Uses configuration from flowConfig.ts for extensibility
function NodesPanel() {
  // onDragStart: Handler for when user starts dragging a node type
  // Sets the node type data in the drag event for the drop target to use
  const onDragStart = (event: DragEvent, nodeType: string) => {
    // Store the node type in the dataTransfer object
    // This data will be available when the item is dropped on the canvas
    event.dataTransfer.setData("application/reactflow", nodeType);

    // Set the drag effect to indicate this is a copy operation
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    // Main panel container positioned on the left side of the screen
    <div className="nodes-panel">
      {/* Panel header */}
      <div className="panel-header">
        <h3>Node Types</h3>
        <p>Drag nodes to the canvas</p>
      </div>

      {/* Container for the list of draggable node types */}
      <div className="nodes-list">
        {/* Map through available nodes to create draggable items */}
        {availableNodes.map((node: NodeTypeConfig) => (
          <div
            key={node.type}
            className="node-item"
            // Make the item draggable
            draggable
            // Handle drag start event
            onDragStart={(event) => onDragStart(event, node.type)}
          >
            {/* Visual indicator for the node type */}
            <div className="node-icon">{node.icon || "📝"}</div>

            {/* Display the node type label */}
            <span className="node-label">{node.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default NodesPanel;
