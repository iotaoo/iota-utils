/**
 * @description: 过滤筛选树 -- search tree
 * @param treeData 数据源
 * @param findStr 关键字
 * @param label 关键字段
 * @return new tree data
 */
export declare const fuzzySearchTree: <T extends TreeData>(treeData: T[], findStr: string, label?: keyof T) => T[];
