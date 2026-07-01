/**
 * @description: delete tree node
 * @param origin 数据源
 * @param id
 * @return new tree data  纯函数
 */

import { TreeData } from "./models";

export function deleteTreeNode<T extends TreeData>(
  origin: T[],
  id: string | number,
  key: keyof T = "id",
): T[] {
  if (!origin || origin.length === 0) return [];

  const result: T[] = [];
  const stack: Array<{ node: T; parentResult: T[] }> = [];

  for (let i = origin.length - 1; i >= 0; i--) {
    stack.push({ node: origin[i], parentResult: result });
  }

  while (stack.length > 0) {
    const { node, parentResult } = stack.pop()!;

    if (node[key] === id) continue;

    const newNode: T = { ...node } as T;

    if (Array.isArray(node.children) && node.children.length > 0) {
      const newChildren: T[] = [];
      for (let i = node.children.length - 1; i >= 0; i--) {
        stack.push({ node: node.children[i] as T, parentResult: newChildren });
      }
      newNode.children = newChildren;
    }

    parentResult.push(newNode);
  }

  return result;
}
