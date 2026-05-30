import { describe, expect, test } from "@jest/globals";
import { toFlatTree, toTreeFlat, findTreeNode, fuzzySearchTree, deleteTreeNode, deepClone, searchTree } from "../src/tree";

const nodeList = [
  {
    id: "1-1",
    title: "Node 1-1",
    children: [
      { id: "1-2-1", title: "Node 1-2-1" },
      { id: "1-2-2", title: "Node 1-2-2" },
    ],
  },
  { id: "2-1", title: "Node 2-1" },
  {
    id: "3-1",
    title: "Node 3-1",
    children: [{ id: "3-2-1", title: "Node 3-2-1", children: [{ id: "3-3-1", title: "Node 3-3-1" }] }],
  },
];

const flatList = [
  { id: "1-1", title: "Node 1-1", parentId: "root" },
  { id: "1-2-1", title: "Node 1-2-1", parentId: "1-1" },
  { id: "1-2-2", title: "Node 1-2-2", parentId: "1-1" },
  { id: "2-1", title: "Node 2-1", parentId: "root" },
  { id: "3-1", title: "Node 3-1", parentId: "root" },
  { id: "3-2-1", title: "Node 3-2-1", parentId: "3-1" },
  { id: "3-3-1", title: "Node 3-3-1", parentId: "3-2-1" },
];

describe("tree utilities", () => {
  describe("toFlatTree", () => {
    test("should convert tree structure to flat array", () => {
      const result = toFlatTree(nodeList);
      expect(result).toHaveLength(7);
      expect(result[0]).toEqual({ id: "1-1", title: "Node 1-1" });
      expect(result[1]).toEqual({ id: "1-2-1", title: "Node 1-2-1" });
      expect(result[2]).toEqual({ id: "1-2-2", title: "Node 1-2-2" });
      expect(result[3]).toEqual({ id: "2-1", title: "Node 2-1" });
      expect(result[4]).toEqual({ id: "3-1", title: "Node 3-1" });
      expect(result[5]).toEqual({ id: "3-2-1", title: "Node 3-2-1" });
      expect(result[6]).toEqual({ id: "3-3-1", title: "Node 3-3-1" });
    });

    test("should handle empty tree", () => {
      const result = toFlatTree([]);
      expect(result).toEqual([]);
    });
  });

  describe("toTreeFlat", () => {
    test("should convert flat array to tree structure", () => {
      const result = toTreeFlat(flatList, "root");
      expect(result).toHaveLength(3);
      expect(result[0]).toEqual({
        id: "1-1",
        title: "Node 1-1",
        parentId: "root",
        children: [
          { id: "1-2-1", title: "Node 1-2-1", parentId: "1-1", children: [] },
          { id: "1-2-2", title: "Node 1-2-2", parentId: "1-1", children: [] },
        ],
      });
      expect(result[1]).toEqual({
        id: "2-1",
        title: "Node 2-1",
        parentId: "root",
        children: [],
      });
      expect(result[2]).toEqual({
        id: "3-1",
        title: "Node 3-1",
        parentId: "root",
        children: [
          {
            id: "3-2-1",
            title: "Node 3-2-1",
            parentId: "3-1",
            children: [{ id: "3-3-1", title: "Node 3-3-1", parentId: "3-2-1", children: [] }],
          },
        ],
      });
    });

    test("should handle empty flat list", () => {
      const result = toTreeFlat([], "root");
      expect(result).toEqual([]);
    });
  });

  describe("findTreeNode", () => {
    test("should find node by id", () => {
      const result = findTreeNode(nodeList, "3-3-1", "id");
      expect(result).toEqual({ id: "3-3-1", title: "Node 3-3-1" });
    });

    test("should return null if node not found", () => {
      const result = findTreeNode(nodeList, "non-existent", "id");
      expect(result).toBeNull();
    });

    test("should find node by custom key", () => {
      const result = findTreeNode(nodeList, "Node 2-1", "title");
      expect(result).toEqual({ id: "2-1", title: "Node 2-1" });
    });
  });

  describe("fuzzySearchTree", () => {
    test("should search nodes by title", () => {
      const result = fuzzySearchTree(nodeList, "3-2");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("3-1");
      expect(result[0].children).toHaveLength(1);
      expect(result[0].children?.[0]?.id).toBe("3-2-1");
    });

    test("should return empty array if no match", () => {
      const result = fuzzySearchTree(nodeList, "non-existent");
      expect(result).toEqual([]);
    });

    test("should handle empty tree", () => {
      const result = fuzzySearchTree([], "test");
      expect(result).toEqual([]);
    });

    test("should support custom childrenKey and labelKey", () => {
      const tree = [
        {
          id: "a",
          name: "Root",
          nodes: [
            { id: "b", name: "Child Node" },
            { id: "c", name: "Other" },
          ],
        },
      ];

      const result = fuzzySearchTree(tree, "Child", { childrenKey: "nodes", labelKey: "name" });
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("a");
      expect(result[0].nodes).toHaveLength(1);
      expect(result[0].nodes?.[0]?.id).toBe("b");
    });
  });

  describe("deleteTreeNode", () => {
    test("should delete node and its children", () => {
      const result = deleteTreeNode(nodeList, "1-1", "id");
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe("2-1");
      expect(result[1].id).toBe("3-1");
    });

    test("should not modify tree if node not found", () => {
      const result = deleteTreeNode(nodeList, "non-existent", "id");
      expect(result).toEqual(nodeList);
    });

    test("should handle empty tree", () => {
      const result = deleteTreeNode([], "1-1", "id");
      expect(result).toEqual([]);
    });
  });

  describe("deepClone", () => {
    test("should deep clone tree structure", () => {
      const cloned = deepClone(nodeList);
      expect(cloned).toEqual(nodeList);
      expect(cloned).not.toBe(nodeList);
      expect(cloned[0]).not.toBe(nodeList[0]);
      expect(cloned[0].children).not.toBe(nodeList[0].children);
    });

    test("should handle circular references", () => {
      const obj: any = { id: 1, name: "test" };
      obj.self = obj;
      const cloned = deepClone(obj);
      expect(cloned.id).toBe(1);
      expect(cloned.name).toBe("test");
      expect(cloned.self).toBe(cloned);
    });

    test("should handle primitive values", () => {
      expect(deepClone(42)).toBe(42);
      expect(deepClone("test")).toBe("test");
      expect(deepClone(true)).toBe(true);
      expect(deepClone(null)).toBeNull();
      expect(deepClone(undefined)).toBeUndefined();
    });

    test("should handle special objects", () => {
      const date = new Date();
      const clonedDate = deepClone(date);
      expect(clonedDate).toEqual(date);
      expect(clonedDate).not.toBe(date);

      const regex = /test/g;
      const clonedRegex = deepClone(regex);
      expect(clonedRegex).toEqual(regex);
      expect(clonedRegex).not.toBe(regex);
    });
  });

  describe("searchTree", () => {
    test("should search nodes by keyword in name", () => {
      const result = searchTree(nodeList, "1-2-1");
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe("1-2-1");
    });

    test("should return empty array for empty keyword", () => {
      const result = searchTree(nodeList, "");
      expect(result).toEqual([]);
    });

    test("should search by custom nameKey", () => {
      const result = searchTree(nodeList, "Node 2-1", { nameKey: "title" });
      expect(result).toHaveLength(1);
      expect(result[0].title).toBe("Node 2-1");
    });

    test("should build fullPath when enabled", () => {
      const result = searchTree(nodeList, "3-3-1", { buildFullPath: true });
      expect(result).toHaveLength(1);
      expect(result[0].fullPath).toBeDefined();
    });

    test("should search in custom searchKeys", () => {
      const treeWithPinyin = [
        {
          id: "1",
          name: "北京",
          pinyin: "beijing",
          children: [],
        },
      ];
      const result = searchTree(treeWithPinyin, "bei", { searchKeys: ["name", "pinyin"] });
      expect(result).toHaveLength(1);
    });

    test("should search in nested children", () => {
      const result = searchTree(nodeList, "Node 3-3-1");
      expect(result).toHaveLength(1);
    });
  });
});
