/**
 * @description: 查找树节点
 * @param origin 数据源
 * @param findValue 找到节点
 * @param key 默认id
 * @return T
 */
import { TreeData } from "./models";

export function findTreeNode<T extends TreeData>(
  origin: T[],
  findValue: T[keyof T],
  key: keyof T = "id",
): T | null {
  // 维护栈，解决栈溢出
  const stack: T[] = [...origin];

  while (stack?.length) {
    const item = stack.shift()!;
    if (item[key] === findValue) return item;
    // 子节点推入栈继续遍历
    if (Array.isArray(item.children)) {
      stack.unshift(...(item.children as T[]));
    }
  }
  return null;
}
