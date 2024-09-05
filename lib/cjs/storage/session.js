
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * @description: sessionStorage Value
 * @param {type: String}
 * @return: [Object,String,null]
 */
function getSessionStorage(key) {
    let storageData = sessionStorage.getItem(key);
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
 * @description: sessionStorage set Value
 * @param {[key,data]}
 * @return:void
 */
function setSessionStorage(key, data) {
    typeof data === "string" ? sessionStorage.setItem(key, data) : sessionStorage.setItem(key, JSON.stringify(data));
}
/**
 * @description: remove sessionStorage key
 * @param { arguments }
 * @return: [Array,undefined]
 */
function removeSessionStorageKey(...args) {
    let errArgs = [];
    args.forEach((item) => {
        typeof item === "string" ? sessionStorage.removeItem(item) : errArgs.push(item);
    });
    return errArgs.length ? { errMsg: "error param", errKey: errArgs } : undefined;
}

exports.getSessionStorage = getSessionStorage;
exports.removeSessionStorageKey = removeSessionStorageKey;
exports.setSessionStorage = setSessionStorage;
