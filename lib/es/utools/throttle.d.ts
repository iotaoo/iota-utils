/**
 * @description: 节流函数
 * @param {func} 需要节流的函数
 * @param {wait} 节流时间区
 * @return {*} (context,...args):void
 */
export declare function throttle<T extends (...args: any[]) => void>(func: T, limit: number): (...args: Parameters<T>) => void;
