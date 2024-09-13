/**
 * %u 字符串替换
 */
export const formatStr = (str: string, ...args: string[]) => {
  let fmtstr = "";
  args.forEach((item) => {
    fmtstr = str.replace("%u", item);
  });
  return fmtstr;
};

/**
 * 字符模版替换，模版字符正则 默认 /\(\((\w+)\)\)/g
 * 可以自定义进行修改
 */
export const templateReplace = (str: string, data: Record<string, any>, regex: RegExp = /\(\((\w+)\)\)/g): string => {
  if (typeof str !== "string") {
    throw new Error("First argument must be a string.");
  }
  if (typeof data !== "object" || data === null) {
    throw new Error("Second argument must be a non-null object.");
  }
  if (!(regex instanceof RegExp)) {
    throw new Error("Third argument must be a valid RegExp.");
  }

  return str.replace(regex, (match, key) => {
    if (key in data) {
      const value = data[key];
      // Convert non-string values to string and handle undefined
      return value !== undefined ? String(value) : "";
    } else {
      // Return the match if the key is not found in the data object
      return match;
    }
  });
};
