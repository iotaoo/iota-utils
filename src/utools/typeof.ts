export function getTypeof(value: any): string {
  return Object.prototype.toString.call(value).slice(8, -1);
}

export function isArray(value: any): boolean {
  return getTypeof(value) === "Array";
}

export function isBoolean(value: any): boolean {
  return getTypeof(value) === "Boolean";
}

export function isString(value: any): boolean {
  return getTypeof(value) === "String";
}

export function isNumber(value: any): boolean {
  return getTypeof(value) === "Number";
}

export function isObject(value: any): boolean {
  return getTypeof(value) === "Object";
}

export function isFunction(value: any): boolean {
  return getTypeof(value) === "Function";
}

export function isMap(value: any): boolean {
  return getTypeof(value) === "Map";
}

export function isSet(value: any): boolean {
  return getTypeof(value) === "Set";
}

export function isSymbol(value: any): boolean {
  return getTypeof(value) === "Symbol";
}
