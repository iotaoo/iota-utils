import {
  arraySlice,
  uniqBy,
  uniqueArrayByProperty,
  removeNullish,
  findByKey,
  filterByKeys,
  groupBy,
  sortBy,
  toMap,
  diffArray,
} from "../src/array";

describe("array utilities", () => {
  test("groupBy should safely handle prototype property names", () => {
    const values = [{ key: "__proto__" }, { key: "constructor" }];
    const result = groupBy(values, "key");

    expect(result["__proto__"]).toEqual([values[0]]);
    expect(result.constructor).toEqual([values[1]]);
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
  });

  test("arraySlice splits into chunks and preserves remainder", () => {
    expect(arraySlice([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test("arraySlice can fill the last chunk", () => {
    expect(arraySlice([1, 2, 3], 2, { fillRemaining: true, fillValue: 0 })).toEqual([[1, 2], [3, 0]]);
  });

  test("uniqBy deduplicates an object array by key", () => {
    const items = [
      { id: 1, name: "A" },
      { id: 2, name: "B" },
      { id: 1, name: "A" },
    ];

    expect(uniqBy(items, "id")).toEqual([
      { id: 1, name: "A" },
      { id: 2, name: "B" },
    ]);
  });

  test("uniqueArrayByProperty is alias for uniqBy", () => {
    const items = [
      { id: 1, name: "A" },
      { id: 1, name: "A" },
    ];

    expect(uniqueArrayByProperty(items, "id")).toEqual([{ id: 1, name: "A" }]);
  });

  test("removeNullish removes only null and undefined", () => {
    expect(removeNullish([0, null, undefined, "", false])).toEqual([0, "", false]);
  });

  test("findByKey returns matching item by default id and custom key", () => {
    const items = [{ id: 1, value: "a" }, { id: 2, value: "b" }];
    expect(findByKey(items, 2)).toEqual({ id: 2, value: "b" });
    expect(findByKey(items, "a", "value")).toEqual({ id: 1, value: "a" });
  });

  test("filterByKeys filters by id list and custom key", () => {
    const items = [
      { id: 1, name: "A" },
      { id: 2, name: "B" },
      { id: 3, name: "C" },
    ];

    expect(filterByKeys(items, [1, 3])).toEqual([
      { id: 1, name: "A" },
      { id: 3, name: "C" },
    ]);
    expect(filterByKeys(items, ["A", "C"], "name")).toEqual([
      { id: 1, name: "A" },
      { id: 3, name: "C" },
    ]);
  });

  test("groupBy groups elements by key", () => {
    const items = [
      { id: 1, category: "x" },
      { id: 2, category: "y" },
      { id: 3, category: "x" },
    ];

    expect(groupBy(items, "category")).toEqual({
      x: [
        { id: 1, category: "x" },
        { id: 3, category: "x" },
      ],
      y: [{ id: 2, category: "y" }],
    });
  });

  test("sortBy sorts ascending and descending", () => {
    const items = [
      { id: 2, name: "B" },
      { id: 1, name: "A" },
    ];

    expect(sortBy(items, "asc", "id")).toEqual([
      { id: 1, name: "A" },
      { id: 2, name: "B" },
    ]);
    expect(sortBy(items, "desc", "id")).toEqual([
      { id: 2, name: "B" },
      { id: 1, name: "A" },
    ]);
  });

  test("toMap converts array to Map keyed by property", () => {
    const items = [
      { id: 1, title: "A" },
      { id: 2, title: "B" },
    ];
    const map = toMap(items, "id");
    expect(map.get(1)).toEqual({ id: 1, title: "A" });
    expect(map.get(2)).toEqual({ id: 2, title: "B" });
    expect(map.size).toBe(2);
  });

  test("diffArray returns added and deleted items by key", () => {
    const oldItems = [
      { id: 1, name: "A" },
      { id: 2, name: "B" },
    ];
    const newItems = [
      { id: 2, name: "B" },
      { id: 3, name: "C" },
    ];

    expect(diffArray(oldItems, newItems)).toEqual({
      added: [3],
      deleted: [1],
    });
    expect(diffArray(oldItems, newItems, { full: true })).toEqual({
      added: [{ id: 3, name: "C" }],
      deleted: [{ id: 1, name: "A" }],
    });
  });
});
