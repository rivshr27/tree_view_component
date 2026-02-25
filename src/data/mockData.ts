import type { TreeNode } from '../types/TreeNode';

export const mockTreeData: TreeNode[] = [
  {
    id: 'node-1',
    name: 'Node 1',
    isExpanded: true,
    children: [
      {
        id: 'child-1',
        name: 'Child 1',
        isExpanded: true,
        children: [
          {
            id: 'threenode-1',
            name: 'ThreeNode 1',
            children: [],
          },
          {
            id: 'threenode-2',
            name: 'ThreeNode 2',
            children: [],
          },
          {
            id: 'threenode-3',
            name: 'ThreeNode 3',
            children: [],
          },
        ],
      },
      {
        id: 'child-2',
        name: 'Child 2',
        isExpanded: false,
        children: [
          {
            id: 'threenode-4',
            name: 'ThreeNode 1',
            children: [],
          },
          {
            id: 'threenode-5',
            name: 'ThreeNode 2',
            children: [],
          },
          {
            id: 'threenode-6',
            name: 'ThreeNode 3',
            children: [],
          },
        ],
      },
      {
        id: 'child-3',
        name: 'Child 3',
        isExpanded: false,
        children: [
          {
            id: 'threenode-7',
            name: 'ThreeNode 1',
            children: [],
          },
          {
            id: 'threenode-8',
            name: 'ThreeNode 2',
            children: [],
          },
          {
            id: 'threenode-9',
            name: 'ThreeNode 3',
            children: [],
          },
        ],
      },
    ],
  },
  {
    id: 'node-2',
    name: 'Node 2',
    isExpanded: false,
    children: [
      {
        id: 'child-4',
        name: 'Child 1',
        isExpanded: false,
        children: [
          {
            id: 'threenode-10',
            name: 'ThreeNode 1',
            children: [],
          },
          {
            id: 'threenode-11',
            name: 'ThreeNode 2',
            children: [],
          },
          {
            id: 'threenode-12',
            name: 'ThreeNode 3',
            children: [],
          },
        ],
      },
      {
        id: 'child-5',
        name: 'Child 2',
        isExpanded: false,
        children: [
          {
            id: 'threenode-13',
            name: 'ThreeNode 1',
            children: [],
          },
          {
            id: 'threenode-14',
            name: 'ThreeNode 2',
            children: [],
          },
          {
            id: 'threenode-15',
            name: 'ThreeNode 3',
            children: [],
          },
        ],
      },
    ],
  },
  {
    id: 'node-3',
    name: 'Node 3',
    isExpanded: false,
    hasMoreChildren: true,
    children: [],
  },
];
