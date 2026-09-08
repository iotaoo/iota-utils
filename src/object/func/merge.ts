/**
 * 深度合并多个对象
 * @description 将多个对象递归合并，后面的对象属性会覆盖前面的
 * @param objs 需要合并的对象列表
 * @returns 合并后的新对象
 * @example
 * const obj1 = { a: { x: 1 }, b: 2 };
 * const obj2 = { a: { y: 2 }, c: 3 };
 * merge(obj1, obj2);
 * // 返回: { a: { x: 1, y: 2 }, b: 2, c: 3 }
 */
export const merge = <T extends Record<string, any>>(
  ...objs: Array<T | null | undefined>
): Record<string, any> => {
  const result: Record<string, any> = Object.create(null);
  const blockedKeys = new Set(["__proto__", "prototype", "constructor"]);

  objs.forEach(obj => {
    if (!obj) return;

    Object.entries(obj).forEach(([key, value]) => {
      if (blockedKeys.has(key)) {
        throw new Error(`非法对象键：'${key}'`);
      }
      if (result[key] && typeof result[key] === 'object' && !Array.isArray(result[key]) &&
          typeof value === 'object' && !Array.isArray(value)) {
        result[key] = merge(result[key], value);
      } else {
        result[key] = value;
      }
    });
  });

  return result;
};
