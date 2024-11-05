/**
 * @description: 对数组进行切片
 * @param array 数据源
 *  @param len 切片的长度
 * @return TT[]
 */
const arraySlice = <T>(array: T[], len: number): T[][] => {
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
