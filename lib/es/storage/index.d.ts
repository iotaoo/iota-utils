/**
 * Storage 变更事件的详细信息
 */
export interface StorageChangeEvent extends Event {
    key: string;
    newValue: string;
    oldValue: string | null;
    storageArea: 'local' | 'session';
}
/**
 * Storage 监听器配置选项
 */
export interface StorageMonitorOptions {
    /** 监听类型：'local' | 'session' | 'both' */
    type?: 'local' | 'session' | 'both';
    /** 是否在值相同时也触发事件 */
    emitUnchanged?: boolean;
    /** 自定义错误处理函数 */
    onError?: (error: Error) => void;
}
/**
 * 监控浏览器存储变化
 * @description 监听并增强 localStorage 和 sessionStorage 的变更事件
 * @param options - 监听器配置选项
 * @returns 清理函数
 * @example
 * const cleanup = monitorStorage({ type: 'both' });
 * window.addEventListener('local', e => console.log(e));
 * window.addEventListener('session', e => console.log(e));
 * cleanup();
 */
export declare const monitorStorage: (options?: StorageMonitorOptions) => () => void;
export * from "./local";
export * from "./session";
