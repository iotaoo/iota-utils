/**
 * 安全获取嵌套对象属性值
 * @description 通过路径字符串安全获取嵌套属性，若路径不存在则返回默认值
 * @param obj 源对象
 * @param path 属性路径，支持点号分隔和数组下标
 * @param defaultValue 默认值
 * @returns 属性值或默认值
 * @example
 * const obj = { a: { b: { c: [1, 2, 3] } } };
 * getNestedValue(obj, 'a.b.c.0');
 * // 返回: 1
 *
 * getNestedValue(obj, 'a.b.d', 'default');
 * // 返回: 'default'
 */
export const getNestedValue = (
  obj: Record<string, any>,
  path: string,
  defaultValue?: unknown
): unknown => {
  const keys = path.split('.');
  let current: unknown = obj;

  for (const key of keys) {
    if (current == null || typeof current !== 'object') {
      return defaultValue;
    }
    current = (current as Record<string, any>)[key];
  }

  return current ?? defaultValue;
};
