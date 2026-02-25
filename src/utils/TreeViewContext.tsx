import React, { createContext, useContext, useState, useCallback } from 'react';
import type { TreeNode, TreeViewContextType } from '../types/TreeNode';
import {
  findNodeById,
  removeNodeFromTree,
  updateNodeInTree,
  generateNodeId,
  moveNodeInTree,
} from './treeUtils';

const TreeViewContext = createContext<TreeViewContextType | undefined>(undefined);

export interface TreeViewProviderProps {
  children: React.ReactNode;
  initialData: TreeNode[];
}

const simulateLazyLoading = async (_nodeId: string): Promise<TreeNode[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sampleChildren: TreeNode[] = [
        { id: generateNodeId(), name: 'Lazy Child 1', children: [] },
        { id: generateNodeId(), name: 'Lazy Child 2', children: [] },
        { id: generateNodeId(), name: 'Lazy Child 3', children: [] },
      ];
      resolve(sampleChildren);
    }, 1000);
  });
};

export const TreeViewProvider: React.FC<TreeViewProviderProps> = ({
  children,
  initialData,
}) => {
  const [nodes, setNodes] = useState<TreeNode[]>(initialData);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);

  const expandNode = useCallback((nodeId: string) => {
    setNodes((prevNodes) =>
      updateNodeInTree(prevNodes, nodeId, { isExpanded: true })
    );
  }, []);

  const collapseNode = useCallback((nodeId: string) => {
    setNodes((prevNodes) =>
      updateNodeInTree(prevNodes, nodeId, { isExpanded: false })
    );
  }, []);

  const toggleNode = useCallback(
    (nodeId: string) => {
      const node = findNodeById(nodes, nodeId);
      if (!node) return;

      if (node.isExpanded) {
        collapseNode(nodeId);
      } else {
        expandNode(nodeId);
      }
    },
    [nodes, expandNode, collapseNode]
  );

  const addNode = useCallback(
    (parentId: string | null, nodeName: string) => {
      const newNode: TreeNode = {
        id: generateNodeId(),
        name: nodeName,
        children: [],
        isExpanded: false,
      };

      if (parentId === null) {
        // Add to root
        setNodes((prevNodes) => [...prevNodes, newNode]);
      } else {
        // Add to parent
        const parentNode = findNodeById(nodes, parentId);
        if (parentNode) {
          setNodes((prevNodes) =>
            updateNodeInTree(prevNodes, parentId, {
              children: [...(parentNode.children || []), newNode],
            })
          );
        }
      }
    },
    [nodes]
  );

  const deleteNode = useCallback((nodeId: string) => {
    setNodes((prevNodes) => removeNodeFromTree(prevNodes, nodeId));
  }, []);

  const editNodeName = useCallback(
    (nodeId: string, newName: string) => {
      if (newName.trim()) {
        setNodes((prevNodes) =>
          updateNodeInTree(prevNodes, nodeId, {
            name: newName,
            isEditing: false,
          })
        );
      }
      setEditingNodeId(null);
    },
    []
  );

  const startEditing = useCallback((nodeId: string) => {
    setEditingNodeId(nodeId);
    setNodes((prevNodes) =>
      updateNodeInTree(prevNodes, nodeId, { isEditing: true })
    );
  }, []);

  const cancelEditing = useCallback(() => {
    if (editingNodeId) {
      setNodes((prevNodes) =>
        updateNodeInTree(prevNodes, editingNodeId, { isEditing: false })
      );
    }
    setEditingNodeId(null);
  }, [editingNodeId]);

  const moveNode = useCallback(
    (nodeId: string, newParentId: string | null, newIndex: number) => {
      setNodes((prevNodes) => moveNodeInTree(prevNodes, nodeId, newParentId, newIndex));
    },
    []
  );

  const loadChildrenAsync = useCallback(
    async (nodeId: string) => {
      // Mark as loading
      setNodes((prevNodes) =>
        updateNodeInTree(prevNodes, nodeId, { isLoading: true })
      );

      try {
        const newChildren = await simulateLazyLoading(nodeId);
        setNodes((prevNodes) =>
          updateNodeInTree(prevNodes, nodeId, {
            children: newChildren,
            isLoading: false,
            hasMoreChildren: false,
          })
        );
      } catch (error) {
        console.error('Failed to load children:', error);
        setNodes((prevNodes) =>
          updateNodeInTree(prevNodes, nodeId, { isLoading: false })
        );
      }
    },
    []
  );

  const value: TreeViewContextType = {
    expandNode,
    collapseNode,
    toggleNode,
    addNode,
    deleteNode,
    editNodeName,
    startEditing,
    cancelEditing,
    moveNode,
    loadChildrenAsync,
  };

  return (
    <TreeViewContext.Provider value={value}>
      {/* We'll pass nodes as a separate context or prop */}
      <TreeViewNodesContext.Provider value={nodes}>
        {children}
      </TreeViewNodesContext.Provider>
    </TreeViewContext.Provider>
  );
};

// Create a separate context for nodes to avoid unnecessary re-renders
const TreeViewNodesContext = createContext<TreeNode[]>([]);

export const useTreeViewContext = (): TreeViewContextType => {
  const context = useContext(TreeViewContext);
  if (!context) {
    throw new Error('useTreeViewContext must be used within TreeViewProvider');
  }
  return context;
};

export const useTreeNodes = (): TreeNode[] => {
  return useContext(TreeViewNodesContext);
};
