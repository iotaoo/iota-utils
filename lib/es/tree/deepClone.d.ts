/**
 * 深拷贝对象或数组，使用迭代方式避免栈溢出
 * @description 支持处理循环引用、特殊对象类型（Date、RegExp等），并使用迭代方式避免深层对象导致的栈溢出
 * @template T - 要克隆的对象类型
 * @param {T} value - 要克隆的值
 * @returns {T} 深度克隆后的值
 * @example
 * // 基础类型
 * deepClone(42); // 42
 * deepClone("text"); // "text"
 *
 * // 数组和对象
 * const obj = { a: [1, { b: 2 }], c: new Date() };
 * const cloned = deepClone(obj);
 *
 * // 循环引用
 * const circular = { a: 1 };
 * circular.self = circular;
 * const clonedCircular = deepClone(circular); // 正确处理循环引用
 */
export declare const deepClone: <T>(value: T) => T;
