/**
 * 选取对象中指定键值对
 * @description 从源对象中提取指定键，返回包含这些键的新对象
 * @param obj 源对象
 * @param keys 需要选取的键数组
 * @returns 只包含指定键的新对象
 * @example
 * const obj = { name: 'zs', age: 12, gender: 'male', address: 'beijing' };
 * pick(obj, ['name', 'age']);
 * // 返回: { name: 'zs', age: 12 }
 */
export const pick = <T extends Record<string, any>>(
  obj: T,
  keys: string[]
): Partial<T> => {
  const result = Object.create(null) as Partial<T>;
  keys.forEach((key) => {
    if (key in obj) {
      result[key as keyof T] = obj[key as keyof T];
    }
  });
  return result;
};
