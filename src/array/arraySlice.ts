/**
 * @description: 对数组进行切片
 * @param array 数据源
 *  @param len 切片的长度
 * @return TT[]
 */
export const arraySlice = <T>(array: T[], len: number): T[][] => {
  const slicedArray: T[][] = [];

  array.forEach((item, index) => {
    const chunkIndex = Math.floor(index / len);

    if (!slicedArray[chunkIndex]) {
      slicedArray[chunkIndex] = [];
    }

    slicedArray[chunkIndex].push(item);
  });

  return slicedArray;
};

// const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
// arraySlice(arr, 4);
