/**
 * @description: 将params code 转成 object
 * @param {objct} [str:string]:any
 * @return {*} string
 */
export const encodeParams = (query: Record<string, any>) => {
  const queryString = "?" + new URLSearchParams(query).toString();
  return queryString;
};
