import { useCallback } from "react";
import type { Node } from "reactflow";
import "./SettingsPanel.css";

// Interface for the SettingsPanel component props
interface SettingsPanelProps {
  selectedNode: Node | null; // The currently selected node, null if none selected
  onNodeUpdate: (nodeId: string, newText: string) => void; // Callback to update node data
  onClose: () => void; // Callback to close the settings panel
}

// SettingsPanel component - allows editing properties of the selected node
// Shows only when a node is selected, replaces NodesPanel
function SettingsPanel({
  selectedNode,
  onNodeUpdate,
  onClose,
}: SettingsPanelProps) {
  // If no node is selected, don't render the panel
  if (!selectedNode) {
    return null;
  }

  // Handle text input changes and update the node data
  const handleTextChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newText = event.target.value;
      // Call the update callback with node ID and new text value
      onNodeUpdate(selectedNode.id, newText);
    },
    [selectedNode.id, onNodeUpdate]
  );

  return (
    // Main panel container positioned on the left side of the screen
    <div className="settings-panel">
      {/* Panel header with title and close button */}
      <div className="panel-header">
        <h3>Node Settings</h3>
        <button
          className="close-button"
          onClick={onClose}
          aria-label="Close settings panel"
        >
          ✕
        </button>
      </div>

      {/* Node information section */}
      <div className="node-info">
        <div className="node-info-item">
          <label>Node ID:</label>
          <span className="node-id-display">{selectedNode.id}</span>
        </div>
        <div className="node-info-item">
          <label>Node Type:</label>
          <span className="node-type-display">{selectedNode.type}</span>
        </div>
      </div>

      {/* Text editing section - main functionality */}
      <div className="settings-section">
        <label htmlFor="node-text" className="settings-label">
          Message Text:
        </label>
        <textarea
          id="node-text"
          className="text-input"
          value={selectedNode.data?.text || ""}
          onChange={handleTextChange}
          placeholder="Enter your message text here..."
          rows={4}
        />
        <p className="help-text">
          This text will be displayed in the node and represents the message
          content.
        </p>
      </div>
    </div>
  );
}

export default SettingsPanel;
