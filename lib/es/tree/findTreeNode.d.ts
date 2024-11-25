/**
 * @description: 查找树节点
 * @param origin 数据源
 * @param findValue 找到节点
 * @param key 默认id
 * @return T
 */
export declare function findTreeNode<T extends TreeData>(origin: T[], findValue: any, key?: keyof T): T | null;
