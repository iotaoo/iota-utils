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

  const dfs = (data: T[]): T[] =>
    data.reduce((list, item) => {
      const labelValue = (item as any)?.[labelKey];
      const isMatch = typeof labelValue === "string" && labelValue.includes(findStr);

      if (isMatch) {
        list.push(item);
        return list;
      }

      const children = (item as any)?.[childrenKey];
      if (children && Array.isArray(children) && children.length > 0) {
        const filteredChildren = dfs(children as T[]);
        if (filteredChildren.length > 0) {
          list.push({
            ...(item as any),
            [childrenKey]: filteredChildren,
          } as T);
        }
      }

      return list;
    }, [] as T[]);

  return dfs(treeData);
};
