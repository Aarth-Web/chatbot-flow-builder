import type { NodeProps } from "reactflow";
import { Handle, Position } from "reactflow";
import "./TextNode.css";

// Interface for the data structure of a text node
interface TextNodeData {
  text: string;
}

// TextNode: Custom node component for text messages in the chatbot flow
// This represents a text message that the chatbot will send
// Props: id, data, selected are provided by React Flow automatically
function TextNode({ id, data, selected }: NodeProps<TextNodeData>) {
  return (
    // Main container with conditional styling based on selection state
    <div className={`text-node ${selected ? "text-node--selected" : ""}`}>
      {/* Target handle at top - allows connections FROM other nodes TO this node */}
      <Handle type="target" position={Position.Top} />

      {/* Node header section - contains icon and title */}
      <div className="node-header">
        <span className="node-icon">💬</span>
        <span className="node-title">Text Message</span>
        {/* Optional: Display node ID for debugging */}
        <span className="node-id">#{id}</span>
      </div>

      {/* Node content section - displays the actual text message */}
      <div className="node-content">
        <p>{data.text}</p>
      </div>

      {/* Source handle at bottom - allows connections FROM this node TO other nodes */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export default TextNode;
