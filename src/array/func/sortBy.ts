/**
 * 数组根据指定字段排序
 * @param array 源数组
 * @param order 排序方式 asc/desc
 * @param key 排序字段，默认 id
 */
export function sortBy<T>(
  array: T[],
  order: "asc" | "desc" = "asc",
  key: keyof T = "id" as keyof T,
): T[] {
  return [...array].sort((a, b) => {
    const valA = a[key];
    const valB = b[key];

    if (valA === valB) return 0;
    const compare = valA > valB ? 1 : -1;
    return order === "asc" ? compare : -compare;
  });
}
