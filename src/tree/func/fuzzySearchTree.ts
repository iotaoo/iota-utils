/**
 * @description: 过滤筛选树 -- filter tree structure
 * @param treeData 数据源
 * @param findStr 关键字
 * @param options 配置项（支持 childrenKey / labelKey）
 * @return 过滤后的树结构
 */

import { FuzzySearchTreeOptions, TreeNode } from "./models";

export const fuzzySearchTree = <T extends TreeNode>(
  treeData: T[],
  findStr: string,
  options: FuzzySearchTreeOptions = {},
): T[] => {
  if (!treeData || treeData.length === 0) return [];

  const labelKey = options.labelKey || "title";
  const childrenKey = options.childrenKey || "children";

  const nodeResultMap = new Map<T, T | null>();
  const stack: Array<{ node: T; visited: boolean }> = [];

  for (let i = treeData.length - 1; i >= 0; i--) {
    stack.push({ node: treeData[i], visited: false });
  }

  while (stack.length > 0) {
    const current = stack[stack.length - 1];

    if (!current.visited) {
      current.visited = true;

      const children = (current.node as any)?.[childrenKey];
      if (children && Array.isArray(children) && children.length > 0) {
        for (let i = children.length - 1; i >= 0; i--) {
          stack.push({ node: children[i] as T, visited: false });
        }
      }
    } else {
      stack.pop();

      const labelValue = (current.node as any)?.[labelKey];
      const isMatch = typeof labelValue === "string" && labelValue.includes(findStr);

      const children = (current.node as any)?.[childrenKey];
      const filteredChildren: T[] = [];

      if (children && Array.isArray(children) && children.length > 0) {
        for (const child of children) {
          const childResult = nodeResultMap.get(child as T);
          if (childResult) {
            filteredChildren.push(childResult);
          }
        }
      }

      if (isMatch || filteredChildren.length > 0) {
        const newNode: T = { ...current.node } as T;
        if (filteredChildren.length > 0) {
          (newNode as any)[childrenKey] = filteredChildren;
        } else {
          delete (newNode as any)[childrenKey];
        }
        nodeResultMap.set(current.node, newNode);
      } else {
        nodeResultMap.set(current.node, null);
      }
    }
  }

  const result: T[] = [];
  for (const node of treeData) {
    const nodeResult = nodeResultMap.get(node);
    if (nodeResult) {
      result.push(nodeResult);
    }
  }

  return result;
};
