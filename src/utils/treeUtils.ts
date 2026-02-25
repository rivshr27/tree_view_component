import type { TreeNode } from '../types/TreeNode';


export const findNodeById = (
  nodes: TreeNode[],
  nodeId: string
): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === nodeId) return node;
    if (node.children) {
      const found = findNodeById(node.children, nodeId);
      if (found) return found;
    }
  }
  return null;
};


export const findParentNode = (
  nodes: TreeNode[],
  nodeId: string,
  parentNode: TreeNode | null = null
): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === nodeId) return parentNode;
    if (node.children) {
      const found = findParentNode(node.children, nodeId, node);
      if (found) return found;
    }
  }
  return null;
};


export const findNodeIndex = (
  nodes: TreeNode[],
  nodeId: string
): number => {
  return nodes.findIndex((node) => node.id === nodeId);
};

export const cloneNode = (node: TreeNode): TreeNode => {
  return {
    ...node,
    children: node.children?.map(cloneNode),
  };
};


export const getAllDescendants = (node: TreeNode): TreeNode[] => {
  const descendants: TreeNode[] = [];
  if (node.children) {
    for (const child of node.children) {
      descendants.push(child);
      descendants.push(...getAllDescendants(child));
    }
  }
  return descendants;
};


export const generateNodeId = (): string => {
  return `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const removeNodeFromTree = (
  nodes: TreeNode[],
  nodeId: string
): TreeNode[] => {
  return nodes
    .filter((node) => node.id !== nodeId)
    .map((node) => ({
      ...node,
      children: node.children ? removeNodeFromTree(node.children, nodeId) : undefined,
    }));
};


export const updateNodeInTree = (
  nodes: TreeNode[],
  nodeId: string,
  updates: Partial<TreeNode>
): TreeNode[] => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return { ...node, ...updates };
    }
    return {
      ...node,
      children: node.children
        ? updateNodeInTree(node.children, nodeId, updates)
        : undefined,
    };
  });
};

export const moveNodeInTree = (
  nodes: TreeNode[],
  nodeId: string,
  newParentId: string | null,
  newIndex: number
): TreeNode[] => {

  if (nodeId === newParentId) return nodes;


  let nodeToMove: TreeNode | null = null;

  const removeNode = (items: TreeNode[]): TreeNode[] => {
    return items
      .filter((node) => {
        if (node.id === nodeId) {
          nodeToMove = cloneNode(node);
          return false;
        }
        return true;
      })
      .map((node) => ({
        ...node,
        children: node.children ? removeNode(node.children) : node.children,
      }));
  };

  const treeWithoutNode = removeNode(nodes);
  if (!nodeToMove) return nodes;


  if (newParentId === null) {

    const result = [...treeWithoutNode];
    result.splice(Math.max(0, Math.min(newIndex, result.length)), 0, nodeToMove);
    return result;
  }


  const addNode = (items: TreeNode[]): TreeNode[] => {
    return items.map((node) => {
      if (node.id === newParentId) {
        const children = node.children || [];
        const newChildren = [...children];
        newChildren.splice(Math.max(0, Math.min(newIndex, newChildren.length)), 0, nodeToMove!);
        return { ...node, children: newChildren };
      }
      return {
        ...node,
        children: node.children ? addNode(node.children) : node.children,
      };
    });
  };

  return addNode(treeWithoutNode);
};
