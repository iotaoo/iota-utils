
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * @description: get value
 * @param {type: String}
 * @return: [Object,String,null]
 */
function getLocalStorage(key) {
    let storageData = localStorage.getItem(key);
    if (storageData) {
        let storage;
        try {
            storage = JSON.parse(storageData);
        }
        catch (err) {
            storage = storageData;
        }
        return storage;
    }
    return storageData;
}
/**
 * @description: set value
 * @param {[key,data]}
 * @return:void
 */
function setLocalStorage(key, data) {
    typeof data === "string" ? localStorage.setItem(key, data) : localStorage.setItem(key, JSON.stringify(data));
}
/**
 * @description: remove
 * @param { arguments }
 * @return: [Array,undefined]
 */
function removeLocalStorageKey(...args) {
    let errArgs = [];
    args.forEach((item) => {
        typeof item === "string" ? localStorage.removeItem(item) : errArgs.push(item);
    });
    return errArgs.length ? { errMsg: "error param", errKey: errArgs } : undefined;
}

exports.getLocalStorage = getLocalStorage;
exports.removeLocalStorageKey = removeLocalStorageKey;
exports.setLocalStorage = setLocalStorage;
