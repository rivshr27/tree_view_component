import React, { useCallback } from 'react';
import type { TreeNode as TreeNodeType } from '../../types/TreeNode';
import { useTreeViewContext, useTreeNodes } from '../../utils/TreeViewContext';
import { TreeNode } from './TreeNode';
import '../../styles/TreeView.css';

interface TreeViewProps {
  className?: string;
}

export const TreeView: React.FC<TreeViewProps> = ({ className = '' }) => {
  const nodes = useTreeNodes();
  const { addNode, moveNode } = useTreeViewContext();

  const handleDragStart = useCallback(
    (e: React.DragEvent, nodeId: string) => {
      e.dataTransfer!.effectAllowed = 'move';
      e.dataTransfer!.setData('text/plain', nodeId);
    },
    []
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer!.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, newParentId: string | null, newIndex: number) => {
      e.preventDefault();
      e.stopPropagation();
      const nodeId = e.dataTransfer!.getData('text/plain');
      if (nodeId) {
        moveNode(nodeId, newParentId, newIndex);
      }
    },
    [moveNode]
  );

  const handleAddRoot = () => {
    const nodeName = prompt('Enter root node name:');
    if (nodeName) {
      addNode(null, nodeName);
    }
  };

  return (
    <div className={`tree-view ${className}`}>
      <div className="tree-view-header">
        <h2>Tree View</h2>
        <button className="add-root-btn" onClick={handleAddRoot}>
          ➕ Add Root Node
        </button>
      </div>

      <div className="tree-view-container">
        {nodes.length === 0 ? (
          <p className="empty-message">No nodes. Click "Add Root Node" to start.</p>
        ) : (
          nodes.map((node: TreeNodeType, index: number) => (
            <div
              key={node.id}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, null, index)}
              style={{ minHeight: '40px' }}
            >
              <TreeNode
                node={node}
                parentId={null}
                index={index}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                level={0}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};
