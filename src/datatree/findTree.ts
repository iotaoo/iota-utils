/**
 * @description: 根据关键key 查找节点
 * @param {data<Array>: 树形数据结构}
 * @param {Object: [key:字段,val:需要找的值]}
 * @return {node data}
 */
type TreeData = {
  [s: string]: any;
  children?: TreeData[];
};

export function findTreeNode(data: TreeData[], { key = "id", val }: { key?: string; val: any }) {
  let result: any = null;
  const fun = (data: TreeData[]) => {
    if (Array.isArray(data)) {
      for (let i = 0; i < data.length; i++) {
        let item: TreeData = data[i]; //每一个节点的数据
        // 如果找到就打断并返回数据
        if (item[key] === val) return (result = item);
        if (item?.children?.length) fun(item.children);
      }
    }
  };
  fun(data);
  return result;
}
