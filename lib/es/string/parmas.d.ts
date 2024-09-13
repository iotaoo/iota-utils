/**
 * @description: 将params code 转成 object
 * @param {string} [queryString]
 * @return {*} object
 */
export declare const decodeParams: (queryString: string) => any;
/**
 * @description: 将params code 转成 object
 * @param {objct} [str:string]:any
 * @return {*} string
 */
export declare const encodeParams: (query: Record<string, any>) => string;
