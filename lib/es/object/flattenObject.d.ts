/**
 * 嵌套对象扁平
 */
export declare const flattenObject: (obj: any, parentKey?: string, res?: any) => any;
/**
 * { name: "zs", age: 12, ike: { fruit: "apply" } };
 * { name: "zs", age: 12, "like.fruit": "apply" };
 */
