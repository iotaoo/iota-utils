/**
 * 根据 ID 列表批量过滤数组（支持自定义 key）
 * @param array 源数组
 * @param ids ID 列表
 * @param key 自定义字段，默认 id
 */
export function filterByKeys<T>(array: T[], ids: any[], key: keyof T = "id" as keyof T): T[] {
  const idSet = new Set(ids);
  return array.filter((item) => idSet.has(item[key]));
}
