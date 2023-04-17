/**
 * @description: 扁平Tree 数据结构，数据如果没有关联将会无法重新组合
 * @param {data<Array>: 树形数据结构}
 * @return {Array: 扁平Tree数据结构的数组}
 */
type TreeData = {
  [s: string]: any;
  children?: TreeData[];
};

export function treeFlat(data: TreeData[]) {
  return data.reduce((res, item) => {
    const { children, ...i } = item;
    return res.concat(i, children && children.length ? treeFlat(children) : []);
  }, []);
}
