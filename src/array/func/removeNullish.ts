/**
 * 从数组中移除 null 和 undefined 值
 * @param array - 输入数组
 * @returns - 移除 null 和 undefined 后的数组
 */
export function removeNullish<T>(array: T[]): NonNullable<T>[] {
  return array.filter((item) => item !== null && item !== undefined) as NonNullable<T>[];
}
