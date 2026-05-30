/**
 * 根据指定字段对数组元素分组
 * @param array 源数组
 * @param key 分组字段
 * @returns 以字段值为键的分组结果
 */
export function groupBy<T>(array: T[], key: keyof T) {
  return array.reduce((acc, item) => {
    const k = item[key] as unknown as string;
    (acc[k] || (acc[k] = [])).push(item);
    return acc;
  }, {} as Record<string, T[]>);
}