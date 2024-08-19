/**
 * @description: sessionStorage Value
 * @param {type: String}
 * @return: [Object,String,null]
 */
export declare function getSessionStorage(key: string): any;
/**
 * @description: sessionStorage set Value
 * @param {[key,data]}
 * @return:void
 */
export declare function setSessionStorage(key: string, data: any): void;
/**
 * @description: remove sessionStorage key
 * @param { arguments }
 * @return: [Array,undefined]
 */
export declare function removeSessionStorageKey(...args: string[]): {
    errMsg: string;
    errKey: string[];
} | undefined;
