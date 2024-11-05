/**
 * @description: delet tree node
 * @param origin 数据源
 * @param id
 * @return new tree data  纯函数
 */
export declare function deleteTreeNode<T extends TreeData>(origin: T[], id: string | number, key?: keyof T): T[];
