/**
 * 将数组转换为键值对的 Map
 * @param array - 输入数组
 * @param key - 键的属性名
 * @returns - Map 对象
 */
export function toMap<T>(array: T[], key: keyof T) {
  return new Map(array.map((item) => [item[key], item]));
}
