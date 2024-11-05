/**
 * 将扁平对象恢复
 */
export declare const unflattenObject: (obj: any) => {};
/**
 * { name: "zs", age: 12, ike: { fruit: "apply" } };
 * { name: "zs", age: 12, "like.fruit": "apply" };
 */
