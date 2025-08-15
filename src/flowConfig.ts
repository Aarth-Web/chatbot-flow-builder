// flowConfig.ts - Central configuration for the chatbot flow builder
// This file contains all configurable constants and types used throughout the application

// Interface defining the structure of a node type configuration
export interface NodeTypeConfig {
  type: string; // Unique identifier for the node type (e.g., 'text', 'choice', 'api')
  label: string; // Human-readable display name for the node type
  icon?: string; // Optional emoji or icon for visual representation
  description?: string; // Optional description for tooltips or help text
}

// Available node types configuration - easily extensible for new node types
// To add a new node type:
// 1. Add entry here with unique 'type' value
// 2. Create corresponding component (e.g., ChoiceNode, ApiNode)
// 3. Register in nodeTypes mapping in App.tsx
export const availableNodes: NodeTypeConfig[] = [
  {
    type: "text",
    label: "Text Message",
    icon: "💬",
    description: "Send a text message to the user",
  },
  // Future node types can be easily added here:
  // {
  //   type: 'choice',
  //   label: 'Multiple Choice',
  //   icon: '❓',
  //   description: 'Present multiple options to the user'
  // },
  // {
  //   type: 'api',
  //   label: 'API Call',
  //   icon: '🔗',
  //   description: 'Make an external API request'
  // }
];

// Default node data configuration for new nodes
export const defaultNodeData = {
  text: "New message", // Default text for text nodes
  // Future defaults for other node types:
  // choices: ['Option 1', 'Option 2'],
  // apiUrl: '',
  // timeout: 5000
};

// Flow validation configuration
export const flowValidation = {
  // Maximum number of end nodes (nodes with no outgoing edges) allowed
  maxEndNodes: 1,
  // Minimum number of end nodes required for a valid flow
  minEndNodes: 1,
  // Maximum number of nodes allowed in a flow (0 = unlimited)
  maxNodes: 0,
  // Whether empty flows are considered valid
  allowEmptyFlow: true,
};

// UI configuration constants
export const uiConfig = {
  // Panel dimensions
  nodesPanelWidth: 250, // Width of the NodesPanel in pixels
  settingsPanelWidth: 300, // Width of the SettingsPanel in pixels

  // Animation durations
  panelTransitionDuration: 200, // Panel slide animation duration in ms
  buttonHoverDuration: 200, // Button hover transition duration in ms

  // Z-index layers for proper element stacking
  zIndex: {
    panels: 1000, // Side panels (NodesPanel, SettingsPanel)
    saveButton: 1001, // Save button should be above panels
    modals: 1002, // Future modals should be above everything
  },
};
