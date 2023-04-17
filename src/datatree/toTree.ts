/**
 * @description: 扁平树生成Tree结构，数据必须是有关联数组
 * @param {Array: 扁平数据 ,any: 关联父级Id}
 * @return {Array：Tree数据结构数组}
 */
type TreeData = {
  id: number | string;
  parentId: number | string;
  children?: TreeData[];
};

export function initToTree(treeArr: TreeData[], parentId?: number | string) {
  // treeArr 变量数据
  // 第一次：查找所有parentId为的数据组成第一级
  const child = treeArr.filter((item: any) => item.parentId === parentId);
  // 第一次：循环parentId为数组
  return child.map((item: TreeData) => {
    return {
      ...item,
      // 当前存在id（id与parentId应该是必须有的）调用initTree() 查找所有parentId为本id的数据
      children: initToTree(treeArr, item.id),
    };
  });
}
