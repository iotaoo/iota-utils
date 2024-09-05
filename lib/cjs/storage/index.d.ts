/**
 * @web 环境下才能使用注册
 * 包含了storage 增删改查封装 存储监听等功能
 * 监听的方式使用的浏览器evet 事件模型
 */
export * from "./local";
export * from "./session";
export declare const monitorLocalStorage: () => void;
/**
 * @这个方法实际没多大用
 */
export declare const monitorSessionStorage: () => void;
