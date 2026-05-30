/**
 * 将数组按指定大小切分成多个子数组
 * @template T - 数组元素的类型
 * @param {T[]} array - 要切分的源数组
 * @param {number} size - 每个切片的大小
 * @param {Object} [options] - 配置选项
 * @param {boolean} [options.fillRemaining=false] - 是否填充最后一个切片到指定大小
 * @param {T} [options.fillValue] - 填充值，当fillRemaining为true时使用
 * @throws {Error} 当size小于等于0时抛出错误
 * @returns {T[][]} 切分后的二维数组
 * @example
 * // 基本用法
 * arrChunk([1, 2, 3, 4, 5], 2) // [[1, 2], [3, 4], [5]]
 *
 * // 使用填充选项
 * arrChunk([1, 2, 3], 2, { fillRemaining: true, fillValue: 0 }) // [[1, 2], [3, 0]]
 */
export const arrChunk = <T>(
  array: T[],
  size: number,
  options: { fillRemaining?: boolean; fillValue?: T } = {}
): T[][] => {
  if (!Number.isFinite(size) || size <= 0) {
    throw new Error('切片大小必须是大于0的有效数字');
  }

  if (!array.length) {
    return [];
  }

  const { fillRemaining = false, fillValue } = options;
  const result: T[][] = [];

  for (let i = 0; i < array.length; i += size) {
    const chunkItem = array.slice(i, i + size);

    if (fillRemaining && chunkItem.length < size && fillValue !== undefined) {
      while (chunkItem.length < size) {
        chunkItem.push(fillValue);
      }
    }

    result.push(chunkItem);
  }

  return result;
};

/**
 * @deprecated 已弃用，请使用 arrChunk 替代
 */
export const arraySlice = arrChunk;

// const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
// arrChunk(arr, 4);