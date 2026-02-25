import React, { useRef, useEffect, useState } from 'react';
import type { TreeNode as TreeNodeType } from '../../types/TreeNode';
import { useTreeViewContext } from '../../utils/TreeViewContext';
import '../../styles/TreeView.css';

interface TreeNodeProps {
  node: TreeNodeType;
  parentId: string | null;
  index?: number;
  onDragStart: (e: React.DragEvent, nodeId: string) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, parentId: string | null, index: number) => void;
  level: number;
}

export const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  onDragStart,
  onDragOver,
  onDrop,
  level,
}) => {
  const {
    toggleNode,
    addNode,
    deleteNode,
    editNodeName,
    startEditing,
    cancelEditing,
    loadChildrenAsync,
  } = useTreeViewContext();

  // const allNodes = useTreeNodes();
  const [inputValue, setInputValue] = useState(node.name);
  const inputRef = useRef<HTMLInputElement>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [draggingOver, setDraggingOver] = useState(false);

  const hasChildren = node.children && node.children.length > 0;
  const isExpanded = node.isExpanded && hasChildren;

  useEffect(() => {
    if (node.isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [node.isEditing]);

  const handleToggle = async () => {
    if (!node.isExpanded && node.hasMoreChildren) {
      // Load children if they haven't been loaded yet
      await loadChildrenAsync(node.id);
    }
    toggleNode(node.id);
  };

  const handleAddChild = () => {
    const childName = prompt('Enter child node name:');
    if (childName) {
      addNode(node.id, childName);
      toggleNode(node.id); // Expand to show the new child
    }
  };

  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    deleteNode(node.id);
    setShowDeleteConfirm(false);
  };

  const handleEditSave = () => {
    editNodeName(node.id, inputValue);
  };

  const handleEditCancel = () => {
    setInputValue(node.name);
    cancelEditing();
  };

  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditSave();
    } else if (e.key === 'Escape') {
      handleEditCancel();
    }
  };

  const handleDragStart = (e: React.DragEvent) => {
    e.stopPropagation();
    onDragStart(e, node.id);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onDragOver(e);
    setDraggingOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.stopPropagation();
    setDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Drop as a child of this node
    onDrop(e, node.id, node.children?.length || 0);
    setDraggingOver(false);
  };

  return (
    <div className="tree-node-container">
      <div
        className={`tree-node ${draggingOver ? 'dragging-over' : ''}`}
        style={{ paddingLeft: `${level * 20}px` }}
        draggable
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="tree-node-content">
          {/* Toggle Icon */}
          <button
            className={`toggle-btn ${hasChildren ? '' : 'invisible'}`}
            onClick={handleToggle}
            title={isExpanded ? 'Collapse' : 'Expand'}
          >
            <span className={`arrow ${isExpanded ? 'expanded' : ''}`}>▶</span>
          </button>

          {/* Node Label or Edit Input */}
          {node.isEditing ? (
            <input
              ref={inputRef}
              type="text"
              className="tree-node-edit-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleEditKeyDown}
              onBlur={handleEditSave}
            />
          ) : (
            <span className="tree-node-label" onDoubleClick={() => startEditing(node.id)}>
              {node.isLoading ? `${node.name} (Loading...)` : node.name}
            </span>
          )}

          {/* Action Buttons */}
          <div className="tree-node-actions">
            {!node.isEditing && (
              <>
                <button
                  className="action-btn add-btn"
                  onClick={handleAddChild}
                  title="Add child node"
                >
                  ➕
                </button>
                <button
                  className="action-btn edit-btn"
                  onClick={() => startEditing(node.id)}
                  title="Edit node name"
                >
                  ✏️
                </button>
                {showDeleteConfirm ? (
                  <>
                    <button
                      className="action-btn confirm-btn"
                      onClick={handleConfirmDelete}
                      title="Confirm delete"
                    >
                      ✓
                    </button>
                    <button
                      className="action-btn cancel-btn"
                      onClick={() => setShowDeleteConfirm(false)}
                      title="Cancel delete"
                    >
                      ✕
                    </button>
                  </>
                ) : (
                  <button
                    className="action-btn delete-btn"
                    onClick={handleDeleteClick}
                    title="Delete node"
                  >
                    🗑️
                  </button>
                )}
              </>
            )}
            {node.isEditing && (
              <>
                <button
                  className="action-btn confirm-btn"
                  onClick={handleEditSave}
                  title="Save"
                >
                  ✓
                </button>
                <button
                  className="action-btn cancel-btn"
                  onClick={handleEditCancel}
                  title="Cancel"
                >
                  ✕
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Children */}
      {isExpanded && node.children && (
        <div className="tree-children">
          {node.children.map((child: TreeNodeType, childIndex: number) => (
            <React.Fragment key={child.id}>
              {/* Drop zone before this child */}
              <div
                className="drop-zone"
                onDragOver={onDragOver}
                onDrop={(e) => onDrop(e, node.id, childIndex)}
                style={{ minHeight: '4px' }}
              />
              {/* Child node */}
              <TreeNode
                node={child}
                parentId={node.id}
                index={childIndex}
                onDragStart={onDragStart}
                onDragOver={onDragOver}
                onDrop={onDrop}
                level={level + 1}
              />
            </React.Fragment>
          ))}
          {/* Drop zone at the end */}
          <div
            className="drop-zone"
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, node.id, node.children?.length || 0)}
            style={{ minHeight: '4px' }}
          />
        </div>
      )}
    </div>
  );
};
