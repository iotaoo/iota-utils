/**
 * @description: 对象数组中某个key 去重
 * @param array 数据源
 *  @param key 根据类型
 * @return T[]
 */
export declare function uniqueArrayByProperty<T>(array: T[], key: keyof T): T[];
