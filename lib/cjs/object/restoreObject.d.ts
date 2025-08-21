/**
 * 将扁平化的对象还原为嵌套结构
 * @description 将使用点号（.）分隔的扁平对象转换回嵌套的对象结构
 * @param {Record<string, unknown>} flatObj - 扁平化的对象
 * @returns {Record<string, unknown>} 还原后的嵌套对象
 * @example
 * const flat = {
 *   'name': 'zs',
 *   'age': 12,
 *   'info.likes.fruit': 'apple',
 *   'info.likes.sports': ['basketball', 'football'],
 *   'info.education': null
 * };
 *
 * restoreObject(flat);
 * // 返回:
 * // {
 * //   name: 'zs',
 * //   age: 12,
 * //   info: {
 * //     likes: {
 * //       fruit: 'apple',
 * //       sports: ['basketball', 'football']
 * //     },
 * //     education: null
 * //   }
 * // }
 */
export declare const restoreObject: (flatObj: Record<string, unknown>) => Record<string, unknown>;
/**
 * @deprecated 请使用 restoreObject 替代，它提供了更好的类型安全性和错误处理
 */
export declare const unflattenObject: (flatObj: Record<string, unknown>) => Record<string, unknown>;
