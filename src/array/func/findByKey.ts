/**
 * 根据单个 ID 查找元素（支持自定义 key）
 * @param array 源数组
 * @param id 要查找的 id
 * @param key 自定义字段，默认 id
 */
export function findByKey<T>(
  array: T[],
  id: any,
  key: keyof T = 'id' as keyof T
): T | undefined {
  return array.find(item => item[key] === id);
}