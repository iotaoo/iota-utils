/**
 * 排除对象中指定键值对
 * @description 从源对象中移除指定键，返回不包含这些键的新对象
 * @param obj 源对象
 * @param keys 需要排除的键数组
 * @returns 排除指定键后的新对象
 * @example
 * const obj = { name: 'zs', age: 12, gender: 'male', address: 'beijing' };
 * omit(obj, ['gender', 'address']);
 * // 返回: { name: 'zs', age: 12 }
 */
export const omit = <T extends Record<string, any>, K extends keyof T>(
  obj: T,
  keys: K[]
): Omit<T, K> => {
  const result = { ...obj };
  keys.forEach(key => {
    delete result[key];
  });
  return result as Omit<T, K>;
};
