/**
 * @description: 下载文件
 * @param stream 文件源，string or buffer
 * @param name 文件名称
 * @param mimeType type josn
 * @return new tree data  纯函数
 */
export declare const downFile: (stream: string | ArrayBuffer, name: string, mimeType?: string) => void;
