/**
 * 判断对象是否为空
 * @description 检查对象是否为空对象、空数组或null/undefined
 * @param obj 需要判断的对象
 * @returns 是否为空
 * @example
 * isEmpty({});           // 返回: true
 * isEmpty([]);           // 返回: true
 * isEmpty(null);         // 返回: true
 * isEmpty({ a: 1 });     // 返回: false
 */
export const isEmpty = (obj: any): boolean => {
  if (obj == null) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  return false;
};
