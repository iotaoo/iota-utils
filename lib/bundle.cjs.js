"use strict";

function add(x, y) {
  return x + y;
}

function sum(x, y) {
  return x - y;
}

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
    } catch (err) {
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
    } catch (err) {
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

exports.add = add;
exports.getLocalStorage = getLocalStorage;
exports.getSessionStorage = getSessionStorage;
exports.removeLocalStorageKey = removeLocalStorageKey;
exports.removeSessionStorageKey = removeSessionStorageKey;
exports.setLocalStorage = setLocalStorage;
exports.setSessionStorage = setSessionStorage;
exports.sum = sum;
//# sourceMappingURL=bundle.cjs.js.map
