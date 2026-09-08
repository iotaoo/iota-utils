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
export const restoreObject = (flatObj: Record<string, unknown>): Record<string, unknown> => {
  const result: Record<string, unknown> = Object.create(null);
  const blockedKeys = new Set(["__proto__", "prototype", "constructor"]);

  Object.entries(flatObj).forEach(([path, value]) => {
    // 跳过空路径
    if (!path) return;

    // 将路径分割成键数组
    const keys = path.split('.');
    let current = result;

    // 遍历路径中的每个键，除了最后一个
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i];

      if (blockedKeys.has(key)) {
        throw new Error(`非法路径键：'${key}'`);
      }
      
      // 如果当前键不存在，创建一个新对象
      if (!Object.prototype.hasOwnProperty.call(current, key)) {
        current[key] = Object.create(null);
      }

      // 如果当前值不是对象，说明路径冲突
      if (typeof current[key] !== 'object' || current[key] === null) {
        throw new Error(`路径冲突：'${path}' 与现有值冲突`);
      }

      // 移动到下一层
      current = current[key] as Record<string, unknown>;
    }

    // 设置最终值
    const lastKey = keys[keys.length - 1];
    if (blockedKeys.has(lastKey)) {
      throw new Error(`非法路径键：'${lastKey}'`);
    }
    current[lastKey] = value;
  });

  return result;
};

/**
 * @deprecated 请使用 restoreObject 替代，它提供了更好的类型安全性和错误处理
 */
export const unflattenObject = restoreObject;
