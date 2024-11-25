/**
 * @description: 扁平树 -> tree data
 * @param origins 数据源
 * @param parentId 父级ID
 * @return 平铺数据
 */
export declare function toTreeFlat<T extends TreeData>(origin: T[], parentId?: number | string): any;
