/**
 * 支持的类型枚举
 */
export declare enum DataType {
    Array = "Array",
    Boolean = "Boolean",
    String = "String",
    Number = "Number",
    Object = "Object",
    Function = "Function",
    AsyncFunction = "AsyncFunction",
    Map = "Map",
    Set = "Set",
    Symbol = "Symbol",
    Date = "Date",
    RegExp = "RegExp",
    Promise = "Promise",
    Null = "Null",
    Undefined = "Undefined",
    BigInt = "BigInt"
}
/**
 * 获取值的具体类型
 * @param value - 要检查的值
 * @returns 返回类型字符串
 */
export declare function getTypeof(value: unknown): string;
export declare const isArray: (arg: any) => arg is any[];
export declare const isBoolean: (value: unknown) => boolean;
export declare const isString: (value: unknown) => boolean;
export declare const isNumber: (value: unknown) => boolean;
export declare const isObject: (value: unknown) => boolean;
export declare const isFunction: (value: unknown) => boolean;
export declare const isMap: (value: unknown) => boolean;
export declare const isSet: (value: unknown) => boolean;
export declare const isSymbol: (value: unknown) => boolean;
export declare const isDate: (value: unknown) => boolean;
export declare const isRegExp: (value: unknown) => boolean;
export declare const isPromise: (value: unknown) => boolean;
export declare const isNull: (value: unknown) => boolean;
export declare const isUndefined: (value: unknown) => boolean;
export declare const isBigInt: (value: unknown) => boolean;
/**
 * 检查值是否为原始类型
 */
export declare const isPrimitive: (value: unknown) => boolean;
/**
 * 检查值是否为普通对象（不包括数组、Map等）
 */
export declare const isPlainObject: (value: unknown) => boolean;
/**
 * 获取值的详细类型信息
 */
export declare const getTypeInfo: (value: unknown) => {
    type: string;
    isPrimitive: boolean;
    isNullable: boolean;
};
