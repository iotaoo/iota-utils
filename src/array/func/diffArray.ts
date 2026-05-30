/**
 * 对比两个数组，返回新增、删除的差异
 * @param oldArr 旧数组
 * @param newArr 新数组
 * @param options 配置项
 * @param options.key 比较字段，默认 id
 * @param options.full 是否返回完整对象，默认 false
 * @returns 新增和删除的数据
 */
export function diffArray<T extends Record<string, any>>(
  oldArr: T[],
  newArr: T[],
  options: {
    key?: keyof T;
    full?: boolean;
  } = {},
): {
  added: T[keyof T][] | T[];
  deleted: T[keyof T][] | T[];
} {
  const { key = "id" as keyof T, full = false } = options;

  const oldMap = new Map(oldArr.map((item) => [item[key], item]));
  const newMap = new Map(newArr.map((item) => [item[key], item]));

  const added = newArr.filter((item) => !oldMap.has(item[key]));

  const deleted = oldArr.filter((item) => !newMap.has(item[key]));

  const format = (list: T[]) => (full ? list : list.map((item) => item[key]));

  return {
    added: format(added),
    deleted: format(deleted),
  };
}
