/**
 * @description: tree data -> 扁平树
 * @param origin 数据源
 * @return treedata
 */
import { TreeData } from "./models";

export function toFlatTree(origin: TreeData[]) {
  const result: TreeData[] = [];
  const stack: TreeData[] = [];

  for (let i = origin.length - 1; i >= 0; i--) {
    stack.push(origin[i]);
  }

  while (stack.length > 0) {
    const item = stack.pop()!;
    const { children, ...rest } = item;
    result.push(rest);

    if (Array.isArray(children) && children.length > 0) {
      for (let i = children.length - 1; i >= 0; i--) {
        stack.push(children[i]);
      }
    }
  }

  return result;
}
