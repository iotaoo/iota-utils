/**
 * 嵌套对象扁平
 */
export const flattenObject = (obj: any, parentKey: string = "", res: any = {}) => {
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      const newKey = parentKey ? `${parentKey}.${key}` : key;
      if (typeof obj[key] === "object" && !Array.isArray(obj[key])) {
        // 递归扁平化对象
        flattenObject(obj[key], newKey, res);
      } else {
        res[newKey] = obj[key];
      }
    }
  }
  return res;
};

/**
 * { name: "zs", age: 12, ike: { fruit: "apply" } };
 * { name: "zs", age: 12, "like.fruit": "apply" };
 */
