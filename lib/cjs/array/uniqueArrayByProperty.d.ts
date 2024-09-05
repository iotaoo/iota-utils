/**
 * @description: 对象数组中去重处理
 * @param array 数据源
 *  @param key 根据类型
 * @return T[]
 */
export declare function uniqueArrayByProperty<T>(array: T[], key: keyof T): T[];
