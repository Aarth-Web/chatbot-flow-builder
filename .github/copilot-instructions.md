# Copilot Instructions

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview

This is a chatbot flow builder application built with React TypeScript and React Flow. The application allows users to create and manage conversational flows using a node-based visual editor.

## Key Technologies

- **React 18** with TypeScript
- **React Flow** for the node-based editor
- **Vite** for build tooling and development server

## Coding Standards

- Use TypeScript with strict type checking
- Follow React functional component patterns with hooks
- Use proper TypeScript type imports (`type` keyword) for type-only imports
- Implement proper state management with React Flow's built-in hooks
- Add comprehensive inline comments explaining component functionality
- Ensure responsive design that fills the viewport

## React Flow Specific Guidelines

- Use `useNodesState` and `useEdgesState` for managing flow state
- Implement proper connection handling with `onConnect` callbacks
- Include essential React Flow components: Controls, MiniMap, Background
- Import React Flow styles: `import 'reactflow/dist/style.css'`
- Use proper TypeScript types for Node, Edge, and Connection interfaces
