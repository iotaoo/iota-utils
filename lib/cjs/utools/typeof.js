
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * 支持的类型枚举
 */
exports.DataType = void 0;
(function (DataType) {
    DataType["Array"] = "Array";
    DataType["Boolean"] = "Boolean";
    DataType["String"] = "String";
    DataType["Number"] = "Number";
    DataType["Object"] = "Object";
    DataType["Function"] = "Function";
    DataType["AsyncFunction"] = "AsyncFunction";
    DataType["Map"] = "Map";
    DataType["Set"] = "Set";
    DataType["Symbol"] = "Symbol";
    DataType["Date"] = "Date";
    DataType["RegExp"] = "RegExp";
    DataType["Promise"] = "Promise";
    DataType["Null"] = "Null";
    DataType["Undefined"] = "Undefined";
    DataType["BigInt"] = "BigInt";
})(exports.DataType || (exports.DataType = {}));
/**
 * 获取值的具体类型
 * @param value - 要检查的值
 * @returns 返回类型字符串
 */
function getTypeof(value) {
    return Object.prototype.toString.call(value).slice(8, -1);
}
/**
 * 类型检查函数生成器
 * @param type - 要检查的类型
 * @returns 返回类型检查函数
 */
const createTypeChecker = (type) => (value) => getTypeof(value) === type;
// 基础类型检查函数
const isArray = Array.isArray;
const isBoolean = createTypeChecker(exports.DataType.Boolean);
const isString = createTypeChecker(exports.DataType.String);
const isNumber = (value) => createTypeChecker(exports.DataType.Number)(value) && !isNaN(value);
const isObject = (value) => createTypeChecker(exports.DataType.Object)(value) && value !== null;
const isFunction = (value) => createTypeChecker(exports.DataType.Function)(value) ||
    createTypeChecker(exports.DataType.AsyncFunction)(value);
const isMap = createTypeChecker(exports.DataType.Map);
const isSet = createTypeChecker(exports.DataType.Set);
const isSymbol = createTypeChecker(exports.DataType.Symbol);
// 扩展类型检查函数
const isDate = createTypeChecker(exports.DataType.Date);
const isRegExp = createTypeChecker(exports.DataType.RegExp);
const isPromise = (value) => createTypeChecker(exports.DataType.Promise)(value) ||
    (value instanceof Promise);
const isNull = createTypeChecker(exports.DataType.Null);
const isUndefined = createTypeChecker(exports.DataType.Undefined);
const isBigInt = createTypeChecker(exports.DataType.BigInt);
/**
 * 检查值是否为原始类型
 */
const isPrimitive = (value) => value === null ||
    value === undefined ||
    isBoolean(value) ||
    isNumber(value) ||
    isString(value) ||
    isSymbol(value) ||
    isBigInt(value);
/**
 * 检查值是否为普通对象（不包括数组、Map等）
 */
const isPlainObject = (value) => {
    if (!isObject(value))
        return false;
    const proto = Object.getPrototypeOf(value);
    return proto === null || proto === Object.prototype;
};
/**
 * 获取值的详细类型信息
 */
const getTypeInfo = (value) => {
    const type = getTypeof(value);
    return {
        type,
        isPrimitive: isPrimitive(value),
        isNullable: value === null || value === undefined
    };
};

exports.getTypeInfo = getTypeInfo;
exports.getTypeof = getTypeof;
exports.isArray = isArray;
exports.isBigInt = isBigInt;
exports.isBoolean = isBoolean;
exports.isDate = isDate;
exports.isFunction = isFunction;
exports.isMap = isMap;
exports.isNull = isNull;
exports.isNumber = isNumber;
exports.isObject = isObject;
exports.isPlainObject = isPlainObject;
exports.isPrimitive = isPrimitive;
exports.isPromise = isPromise;
exports.isRegExp = isRegExp;
exports.isSet = isSet;
exports.isString = isString;
exports.isSymbol = isSymbol;
exports.isUndefined = isUndefined;
