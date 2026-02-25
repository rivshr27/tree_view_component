#  React Tree View Component

A fully functional, feature-rich Tree View component built with React and TypeScript. This project includes expand/collapse functionality, drag-and-drop support, lazy loading, inline editing, and node deletion with confirmation.

## Features

### Core Features
- **Expand / Collapse Nodes** - Toggle parent nodes to show/hide children with smooth animations
- **Add New Nodes** - Add child nodes to any parent node via prompt dialog
- **Remove Nodes** - Delete any node (including its subtree) with confirmation dialog
- **Drag & Drop Support** - Reorder nodes within the same level or move across different parent nodes while maintaining hierarchy
- **Lazy Loading** - Load child nodes on demand when parent is expanded (with simulated async API calls)
- **Edit Node Names** - Double-click any node to edit its name inline
- **Visual Feedback** - Hover effects, dragging states, and color-coded action buttons

### Technical Features
- Built with **React 18** + **TypeScript** for type safety
- **Vite** for fast development and optimized builds
- **Context API** for global state management
- Clean component decomposition with reusable components
- Utility functions for tree operations (find, update, remove, move nodes)
- Comprehensive error handling
- Responsive design for mobile and desktop

## Project Structure

```
src/
├── components/
│   └── TreeView/
│       ├── TreeView.tsx       # Main TreeView component
│       ├── TreeNode.tsx       # Individual node component
│       └── index.ts           # Exports
├── types/
│   └── TreeNode.ts            # TypeScript type definitions
├── utils/
│   ├── treeUtils.ts           # Tree manipulation utilities
│   └── TreeViewContext.tsx    # React Context for state management
├── styles/
│   └── TreeView.css           # Component styles
├── data/
│   └── mockData.ts            # Sample tree data
├── App.tsx                    # Main application component
├── App.css                    # Application styles
└── index.css                  # Global styles
```

## Getting Started

### Prerequisites
- Node.js 18+ or 20+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
# Build optimized production bundle
npm run build

# Preview production build
npm run preview
```

## How to Use

### Basic Operations

1. **Add Root Node**
   - Click the "➕ Add Root Node" button at the top
   - Enter a name in the prompt dialog

2. **Expand/Collapse**
   - Click the arrow (▶) next to any parent node to toggle expansion
   - The arrow rotates to show state

3. **Add Child Node**
   - Hover over any node to reveal action buttons
   - Click "➕" to add a child
   - Enter the child name in the prompt

4. **Edit Node Name**
   - Hover over a node and click "✏️" button, OR
   - Double-click the node name
   - Edit the text inline and press Enter to save or Escape to cancel

5. **Delete Node**
   - Hover over a node and click "🗑️" button
   - Confirm deletion in the follow-up button prompt
   - The entire subtree will be removed

6. **Drag & Drop**
   - Click and hold on any node to start dragging
   - Drag over other nodes to reorder or move to different parents
   - Drop to complete the operation
   - Visual feedback shows where the node will land

## Component API

### TreeViewProvider Props

```typescript
interface TreeViewProviderProps {
  children: React.ReactNode;
  initialData: TreeNode[];
}
```

Wrap your app with `TreeViewProvider` to enable the Tree View functionality.

### TreeView Component Props

```typescript
interface TreeViewProps {
  className?: string;
}
```

Use the `className` prop to add custom styling.

### useTreeViewContext Hook

The context provides these methods:

```typescript
interface TreeViewContextType {
  expandNode: (nodeId: string) => void;
  collapseNode: (nodeId: string) => void;
  toggleNode: (nodeId: string) => void;
  addNode: (parentId: string | null, nodeName: string) => void;
  deleteNode: (nodeId: string) => void;
  editNodeName: (nodeId: string, newName: string) => void;
  startEditing: (nodeId: string) => void;
  cancelEditing: () => void;
  moveNode: (nodeId: string, newParentId: string | null, newIndex: number) => void;
  loadChildrenAsync: (nodeId: string) => Promise<void>;
}
```

### TreeNode Type Definition

```typescript
interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  hasMoreChildren?: boolean;
  isEditing?: boolean;
}
```




##  Lazy Loading

The component includes built-in lazy loading simulation:

- Nodes with `hasMoreChildren: true` will trigger async loading
- Set `isLoading` to show loading state
- Simulated API call takes 1 second
- Automatically loads and merges child nodes

To implement real API loading, modify the `simulateLazyLoading` function in `TreeViewContext.tsx`.


## Testing

The application includes comprehensive example data in `mockData.ts`. Try these actions:

1. Expand the "Project Structure" node
2. Add a new child node
3. Edit a node name (double-click or use edit button)
4. Drag nodes around to reorder
5. Delete nodes and confirm
6. Click on the "Documentation" node with "hasMoreChildren" flag to trigger lazy loading





