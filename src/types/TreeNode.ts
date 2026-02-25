
export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  hasMoreChildren?: boolean; 
  isEditing?: boolean;
}

export interface DragItem {
  nodeId: string;
  parentId: string | null;
  index: number;
}


export interface TreeViewContextType {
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
