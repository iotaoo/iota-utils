/**
 * @description: 对象数组中去重处理
 * @param array 数据源
 *  @param key 根据类型
 * @return T[]
 */
export function uniqueArrayByProperty<T>(array: T[], key: keyof T): T[] {
  return array.reduce((acc, item) => {
    if (!acc.some((existingItem) => existingItem[key] === item[key])) {
      acc.push(item);
    }
    return acc;
  }, [] as T[]);
}
