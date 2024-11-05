/**
 * 将扁平对象恢复
 */
export const unflattenObject = (obj: any) => {
  const result = {};
  for (let flatKey in obj) {
    if (obj.hasOwnProperty(flatKey)) {
      const keys = flatKey.split(".");
      keys.reduce((acc: any, key: string, index: number) => {
        if (index === keys.length - 1) {
          acc[key] = obj[flatKey]; // 最后一级赋值
        } else {
          acc[key] = acc[key] || {}; // 继续嵌套
        }
        return acc[key];
      }, result);
    }
  }
  return result;
};

/**
 * { name: "zs", age: 12, ike: { fruit: "apply" } };
 * { name: "zs", age: 12, "like.fruit": "apply" };
 */
