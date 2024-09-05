/**
 * @description: get value
 * @param {type: String}
 * @return: [Object,String,null]
 */
export declare function getLocalStorage(key: string): any;
/**
 * @description: set value
 * @param {[key,data]}
 * @return:void
 */
export declare function setLocalStorage(key: string, data: any): void;
/**
 * @description: remove
 * @param { arguments }
 * @return: [Array,undefined]
 */
export declare function removeLocalStorageKey(...args: string[]): {
    errMsg: string;
    errKey: string[];
} | undefined;
