/**
 * @description: 搜索树 -- search tree with flexible options
 * @param nodes 数据源
 * @param searchValue 搜索关键字
 * @param options 搜索选项配置
 * @return 匹配的节点数组
 */

import { SearchTreeOptions, TreeNode } from "./models";

export const searchTree = <T extends TreeNode>(
  nodes: T[],
  searchValue: string,
  options: SearchTreeOptions = {},
): (T & { fullPath?: string })[] => {
  const keyword = (searchValue || "").trim();
  if (!keyword) {
    return [];
  }

  const nameKey = options.nameKey || "name";
  const childrenKey = options.childrenKey || "children";
  const buildFullPath = options.buildFullPath !== false;
  const searchKeys =
    options.searchKeys && options.searchKeys.length > 0 ?
      options.searchKeys
    : [nameKey, "title", "label", "pinyin", "pinyinsearch"];

  const filtered: (T & { fullPath?: string })[] = [];

  const getText = (node: any, key: string) => {
    const value = node ? node[key] : "";
    if (value === null || value === undefined) {
      return "";
    }
    return String(value);
  };

  const getName = (node: any) => {
    for (const key of searchKeys) {
      const value = getText(node, key);
      if (value) return value;
    }
    return "";
  };

  const isMatch = (node: any) => {
    for (const key of searchKeys) {
      if (getText(node, key).includes(keyword)) {
        return true;
      }
    }
    return false;
  };

  const stack: Array<{ node: T; currentPath: string }> = [];

  for (let i = (nodes || []).length - 1; i >= 0; i--) {
    stack.push({ node: nodes[i], currentPath: "" });
  }

  while (stack.length > 0) {
    const { node, currentPath } = stack.pop()!;

    const nodeName = getName(node);
    const fullPath =
      buildFullPath && nodeName ?
        currentPath ? `${currentPath}/${nodeName}`
        : nodeName
      : undefined;

    if (isMatch(node)) {
      filtered.push({ ...node, fullPath });
    }

    const children = node ? (node as any)[childrenKey] : null;
    if (children && Array.isArray(children) && children.length > 0) {
      for (let i = children.length - 1; i >= 0; i--) {
        stack.push({ node: children[i] as T, currentPath: fullPath || currentPath });
      }
    }
  }

  return filtered;
};
