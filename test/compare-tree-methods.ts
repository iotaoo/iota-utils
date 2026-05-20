import { fuzzySearchTree, searchTree } from "../src/tree";

const testData = [
  {
    id: "1-1",
    name: "Node 1-1",
    title: "Node 1-1",
    children: [
      { id: "1-2-1", name: "Node 1-2-1", title: "Node 1-2-1" },
      { id: "1-2-2", name: "Node 1-2-2", title: "Node 1-2-2" },
    ],
  },
  { id: "2-1", name: "Node 2-1", title: "Node 2-1" },
  {
    id: "3-1",
    name: "Node 3-1",
    title: "Node 3-1",
    children: [
      {
        id: "3-2-1",
        name: "Node 3-2-1",
        title: "Node 3-2-1",
        children: [{ id: "3-3-1", name: "Node 3-3-1", title: "Node 3-3-1" }],
      },
    ],
  },
];

console.log("=== 对比两个树搜索方法 ===\n");

// 测试1: 搜索"3-2"
console.log("测试1: 搜索包含 '3-2' 的节点\n");

console.log("1. fuzzySearchTree 结果 (树结构):");
const fuzzyResult = fuzzySearchTree(testData, "3-2", "title");
console.log(JSON.stringify(fuzzyResult, null, 2));

console.log("\n2. searchTree 结果 (扁平数组):");
const searchResult = searchTree(testData, "3-2", { nameKey: "title", searchKeys: ["title"] });
console.log(JSON.stringify(searchResult, null, 2));

console.log("\n=== 关键差异 ===");
console.log("fuzzySearchTree 返回树结构，保留 children");
console.log("searchTree 返回扁平数组，每个匹配节点单独一项");
