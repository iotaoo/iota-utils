import { TreeData } from "./models";

/**
 * @description: 扁平树 -> tree data
 * @param origins 数据源
 * @param parentId 父级ID
 * @return 平铺数据
 */
export function toTreeFlat<T extends TreeData>(origin: T[], parentId: number | string = "root") {
  const nodeMap = new Map<T[keyof T], T>();
  const result: T[] = [];

  for (const item of origin) {
    nodeMap.set((item as any).id, { ...item, children: [] } as T);
  }

  for (const item of origin) {
    const node = nodeMap.get((item as any).id)!;
    const parentNode = nodeMap.get((item as any).parentId);

    if (parentNode) {
      (parentNode as any).children.push(node);
    } else if ((item as any).parentId === parentId) {
      result.push(node);
    }
  }

  return result;
}
