export const awitto = async <T = any>(promise: Promise<T>): Promise<[any, T | null]> => {
  try {
    const result = await promise;
    return [null, result];
  } catch (error) {
    return [error, null];
  }
};
