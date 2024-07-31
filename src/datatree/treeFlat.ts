/**
 * @description: 扁平treeData 树结构
 * @param origin 数据源
 * @return treedata
 */
export function treeFlat(origin: TreeData[]) {
  return origin.reduce((res, item) => {
    const { children, ...i } = item;
    return res.concat(i, children && children.length ? treeFlat(children) : []);
  }, []);
}
