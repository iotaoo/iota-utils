/**
 * @description: 拉流下载方法
 * @param path 下载url
 * @param defaultName 匹配请求如果没有使用名称
 * @param token 鉴权 Authorization
 * @param params 参数 object
 */
export declare const downStream: (path: string, defaultName?: string, token?: string, params?: Record<string, any>) => void;
