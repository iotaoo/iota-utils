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
    : [nameKey, "pinyin", "pinyinsearch"];

  const filtered: (T & { fullPath?: string })[] = [];

  const getText = (node: any, key: string) => {
    const value = node ? node[key] : "";
    if (value === null || value === undefined) {
      return "";
    }
    return String(value);
  };

  const getName = (node: any) => getText(node, nameKey);

  const isMatch = (node: any) => {
    for (const key of searchKeys) {
      if (getText(node, key).includes(keyword)) {
        return true;
      }
    }
    return false;
  };

  const search = (items: T[], currentPath: string) => {
    items.forEach((node: any) => {
      const nodeName = getName(node);
      const fullPath =
        buildFullPath && nodeName ?
          currentPath ? `${currentPath}/${nodeName}`
          : nodeName
        : undefined;

      if (isMatch(node)) {
        filtered.push({ ...node, fullPath });
      }

      const children = node ? node[childrenKey] : null;
      if (children && Array.isArray(children) && children.length > 0) {
        search(children as T[], fullPath || currentPath);
      }
    });
  };

  search(nodes || [], "");
  return filtered;
};
