/**
 * %u 字符串替换
 */
export declare const formatStr: (str: string, ...args: string[]) => string;
/**
 * 字符模版替换，模版字符正则 默认 /\(\((\w+)\)\)/g
 * 可以自定义进行修改
 */
export declare const templateReplace: (str: string, data: Record<string, any>, regex?: RegExp) => string;
