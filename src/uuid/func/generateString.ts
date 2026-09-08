/**
 * @description: 需要以字母开头的随机字符串
 * @param length 字符串长度 默认8
 * @return string
 */
export const generateString = (length: number = 8): string => {
  if (!Number.isInteger(length) || length <= 0) {
    throw new RangeError("length must be a positive integer");
  }

  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const randomValues = new Uint32Array(length);
  crypto.getRandomValues(randomValues);

  let result = String.fromCharCode(65 + (randomValues[0] % 26));
  for (let index = 1; index < length; index++) {
    result += characters[randomValues[index] % characters.length];
  }

  return result;
};
