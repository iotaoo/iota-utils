/**
 * @description: tree data -> 扁平树
 * @param origin 数据源
 * @return treedata
 */
import { TreeData } from "./models";

export function toFlatTree(origin: TreeData[], parentId: number | string = "root") {
  const result: TreeData[] = [];
  const stack: { node: TreeData; parentId: number | string }[] = [];

  for (let i = origin.length - 1; i >= 0; i--) {
    stack.push({ node: origin[i], parentId });
  }

  while (stack.length > 0) {
    const { node: item, parentId: currentParentId } = stack.pop()!;
    const { children, ...rest } = item;
    result.push({ ...rest, parentId: currentParentId });

    if (Array.isArray(children) && children.length > 0) {
      for (let i = children.length - 1; i >= 0; i--) {
        stack.push({ node: children[i], parentId: item.id });
      }
    }
  }

  return result;
}
