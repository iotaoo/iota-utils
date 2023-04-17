/**
 * @description: 过滤树形数据的方法
 * @param {* treeData => 要过滤的树源数据}
 * @param {* findStr => 过滤的内容}
 * @param {* label => 过滤的字段}
 * @return {* 返回一个新的树形结构}
 */
type TreeData = {
  [s: string]: any;
  children?: TreeData[];
};

export const filtterTree = (treeData: TreeData[], findStr: string, label: string = "title") => {
  if (!treeData) return [];
  let list: TreeData[] = [];
  treeData.forEach((item) => {
    if (item[label].indexOf(findStr) > -1) {
      let child = item.children && (filtterTree(item.children, findStr) as TreeData[]);
      // 若菜单下级不存在搜索目标则全部添加进去
      child = child && child.length > 0 ? child : item.children;
      const obj = { ...item, children: child };
      list.push(obj);
    } else {
      if (item.children && item.children.length > 0) {
        const child = filtterTree(item.children, findStr);
        const obj = { ...item, children: child };
        if (child && child.length > 0) list.push(obj);
      }
    }
  });
  return list;
};
