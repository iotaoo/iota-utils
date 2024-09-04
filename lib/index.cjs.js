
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

/**
 * @web 环境下才能使用注册
 * 包含了storage 增删改查封装 存储监听等功能
 * 监听的方式使用的浏览器evet 事件模型
 */
// init envet storage change
const monitorLocalStorage = () => {
    let originalSetItem = localStorage.setItem;
    //重写setItem函数
    localStorage.setItem = function (key, newValue) {
        //创建setItemEvent事件
        let event = new Event("localStorage");
        event.key = key;
        event.newValue = newValue;
        //提交setItemEvent事件
        window.dispatchEvent(event);
        //执行原setItem函数
        originalSetItem.call(this, key, newValue);
    };
};
/**
 * @这个方法实际没多大用
 */
const monitorSessionStorage = () => {
    let originalSetItem = sessionStorage.setItem;
    //重写setItem函数
    sessionStorage.setItem = function (key, newValue) {
        //创建setItemEvent事件
        let event = new Event("sessionStorage");
        event.key = key;
        event.newValue = newValue;
        //提交setItemEvent事件
        window.dispatchEvent(event);
        //执行原setItem函数
        originalSetItem.call(this, key, newValue);
    };
};
// 用于local 监听
const monitorStorage = () => {
    monitorLocalStorage();
    monitorSessionStorage();
};
monitorStorage();

function getTypeof(value) {
    return Object.prototype.toString.call(value).slice(8, -1);
}
function isArray(value) {
    return getTypeof(value) === "Array";
}
function isBoolean(value) {
    return getTypeof(value) === "Boolean";
}
function isString(value) {
    return getTypeof(value) === "String";
}
function isNumber(value) {
    return getTypeof(value) === "Number";
}
function isObject(value) {
    return getTypeof(value) === "Object";
}
function isFunction(value) {
    return getTypeof(value) === "Function";
}
function isMap(value) {
    return getTypeof(value) === "Map";
}
function isSet(value) {
    return getTypeof(value) === "Set";
}
function isSymbol(value) {
    return getTypeof(value) === "Symbol";
}

/**
 * @description: Sleep 主线程阻塞方法
 * @return {*} int 单位 ms
 */
const sleep = (ms) => {
    let target = new Date().getTime() + ms;
    while (true) {
        let now = new Date().getTime();
        if (now >= target)
            break;
    }
};

/**
 * @description: 复制文本
 * @param {string} content
 * @return {*} string
 */
const copyText = (text) => {
    if (navigator.clipboard && window.isSecureContext) {
        // navigator clipboard 向剪贴板写文本
        return navigator.clipboard.writeText(text);
    }
    else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
    }
};

/**
 * @description: 防抖函数
 * @param {func} 需要防抖的函数
 * @param {wait} 防抖时间
 * @return {*} (context,...args):void
 */
function debounce(func, wait) {
    let timeout;
    return function (...args) {
        const context = this; // 保存当前的 this 上下文
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(context, args); // 使用 apply 绑定 this 和传递参数
        }, wait);
    };
}

/**
 * @description: 节流函数
 * @param {func} 需要节流的函数
 * @param {wait} 节流时间区
 * @return {*} (context,...args):void
 */
function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function (...args) {
        const now = Date.now();
        const context = this; // 保存当前的 this 上下文
        if (!lastRan) {
            func.apply(context, args);
            lastRan = now;
        }
        else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(() => {
                if (now - lastRan >= limit) {
                    func.apply(context, args);
                    lastRan = now;
                }
            }, limit - (now - lastRan));
        }
    };
}

/**
 * @description: 下载文件
 * @param stream 文件源，string or buffer
 * @param name 文件名称
 * @param mimeType type josn
 * @return new tree data  纯函数
 */
const downFile = (stream, name, mimeType = "text/plain;charset=utf-8") => {
    // 创建 Blob 对象
    let blob;
    if (typeof stream === "string") {
        blob = new Blob([stream], { type: mimeType });
    }
    else {
        blob = new Blob([stream], { type: mimeType });
    }
    // 创建下载链接并触发下载
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    // 清理创建的 URL 对象
    URL.revokeObjectURL(a.href);
};

/**
 * @description: 拉流下载方法
 * @param path 下载url
 * @param defaultName 匹配请求如果没有使用名称
 * @param token 鉴权 Authorization
 * @param params 参数 object
 */
const downStream = (path, defaultName, token, params) => {
    // 处理查询参数
    const queryParams = new URLSearchParams(params).toString();
    const urlWithParams = queryParams ? `${path}?${queryParams}` : path;
    const xhr = new XMLHttpRequest();
    xhr.open("GET", urlWithParams);
    xhr.responseType = "blob";
    if (token)
        xhr.setRequestHeader("Authorization", token);
    xhr.onload = function () {
        if (xhr.status === 200 || xhr.status === 304) {
            const disposition = xhr.getResponseHeader("Content-Disposition");
            let filename = defaultName;
            // 从 Content-Disposition 中提取文件名
            if (disposition && disposition.indexOf("attachment") !== -1) {
                const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                const matches = filenameRegex.exec(disposition);
                if (matches != null && matches[1]) {
                    filename = matches[1].replace(/['"]/g, "");
                }
            }
            // 下载文件
            downFile(this.response, filename);
        }
        else {
            console.error(`Failed to download file. Status: ${xhr.status}`);
        }
    };
    xhr.onerror = function () {
        console.error("Request failed.");
    };
    xhr.send();
};

/**
 * @description: tree data -> 扁平树
 * @param origin 数据源
 * @return treedata
 */
function toFlatTree(origin) {
    return origin.reduce((res, item) => {
        const { children, ...i } = item;
        return res.concat(i, children && children.length ? toFlatTree(children) : []);
    }, []);
}

/**
 * @description: 扁平树 -> tree data
 * @param origins 数据源
 * @param parentId 父级ID
 * @return 平铺数据
 */
function toTreeFlat(origin, parentId = "root") {
    // treeArr 变量数据
    // 第一次：查找所有parentId为的数据组成第一级
    const child = origin.filter((item) => item.parentId === parentId);
    // 第一次：循环parentId为数组
    return child.map((item) => {
        return {
            ...item,
            // 当前存在id（id与parentId应该是必须有的）调用initTree() 查找所有parentId为本id的数据
            children: toTreeFlat(origin, item.id),
        };
    });
}

/**
 * @description: 查找树节点
 * @param origin 数据源
 * @param findValue 找到节点
 * @param key 默认id
 * @return T
 */
function findTreeNode(origin, findValue, key = "id") {
    let result = null;
    const fun = (data) => {
        if (Array.isArray(data)) {
            for (let i = 0; i < data.length; i++) {
                let item = data[i];
                if (item[key] === findValue) {
                    result = item;
                    return;
                }
                if (item.children && item.children.length) {
                    fun(item.children);
                }
            }
        }
    };
    fun(origin);
    return result;
}

/**
 * @description: 过滤筛选树 -- search tree
 * @param treeData 数据源
 * @param findStr 关键字
 * @param label 关键字段
 * @return new tree data
 */
const fuzzySearchTree = (treeData, findStr, label = "title") => {
    if (!treeData)
        return [];
    let list = [];
    treeData.forEach((item) => {
        // 确保label属性是字符串并且包含findStr
        if (typeof item[label] === "string" && item[label].includes(findStr)) {
            // 递归处理子节点
            let children = item.children ? fuzzySearchTree(item.children, findStr, label) : [];
            // 如果子节点中没有匹配的项，则保留原子节点
            children = children.length > 0 ? children : item.children;
            // 构造新的节点，保留匹配的子节点
            const obj = { ...item, children };
            list.push(obj);
        }
        else if (item.children && item.children.length > 0) {
            // 如果当前节点不匹配，但有子节点，则递归处理子节点
            const children = fuzzySearchTree(item.children, findStr, label);
            // 如果子节点中有匹配的项，则保留当前节点，并更新其子节点
            if (children.length > 0) {
                const obj = { ...item, children };
                list.push(obj);
            }
        }
    });
    return list;
};

/**
 * @description: 过滤筛选树 -- search tree
 * @param origin 数据源
 * @param id
 * @return new tree data  纯函数
 */
function deleteTreeNode(origin, id, key = "id") {
    return origin.filter((node) => {
        if (node.children) {
            node.children = deleteTreeNode(node.children, id, key);
        }
        return node[key] !== id;
    });
}

/**
 * @description: 深拷贝
 * @param {any} obj
 * @return {*} obj
 */
const deepClone = (obj) => {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }
    if (Array.isArray(obj)) {
        const arrCopy = [];
        for (const item of obj) {
            arrCopy.push(deepClone(item));
        }
        return arrCopy;
    }
    const objCopy = {};
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            objCopy[key] = deepClone(obj[key]);
        }
    }
    return objCopy;
};

/**
 * @description: uuid
 * @param template uuid模板 默认
 * @return string
 */
const generateUUID = (template = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx") => {
    // Helper function to generate a random hex digit
    const randomHexDigit = (c) => {
        const r = crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c === "x" ? 0 : 4));
        return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
    };
    // Generate UUID based on template
    return template.replace(/[xy]/g, randomHexDigit);
};

/**
 * @description: 需要以字母开头的随机字符串
 * @param length 字符串长度 默认8
 * @return string
 */
const generateString = (length = 8) => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const randomChar = () => characters.charAt(Math.floor(Math.random() * characters.length));
    const timestamp = Date.now().toString(36); // Use timestamp for uniqueness
    let result = timestamp + Array.from({ length: length - timestamp.length }, randomChar).join("");
    return result.charAt(0).toUpperCase() + result.slice(1); // Ensure it starts with a letter
};

exports.copyText = copyText;
exports.debounce = debounce;
exports.deepClone = deepClone;
exports.deleteTreeNode = deleteTreeNode;
exports.downFile = downFile;
exports.downStream = downStream;
exports.findTreeNode = findTreeNode;
exports.fuzzySearchTree = fuzzySearchTree;
exports.generateString = generateString;
exports.generateUUID = generateUUID;
exports.getLocalStorage = getLocalStorage;
exports.getSessionStorage = getSessionStorage;
exports.getTypeof = getTypeof;
exports.isArray = isArray;
exports.isBoolean = isBoolean;
exports.isFunction = isFunction;
exports.isMap = isMap;
exports.isNumber = isNumber;
exports.isObject = isObject;
exports.isSet = isSet;
exports.isString = isString;
exports.isSymbol = isSymbol;
exports.monitorLocalStorage = monitorLocalStorage;
exports.monitorSessionStorage = monitorSessionStorage;
exports.removeLocalStorageKey = removeLocalStorageKey;
exports.removeSessionStorageKey = removeSessionStorageKey;
exports.setLocalStorage = setLocalStorage;
exports.setSessionStorage = setSessionStorage;
exports.sleep = sleep;
exports.throttle = throttle;
exports.toFlatTree = toFlatTree;
exports.toTreeFlat = toTreeFlat;
//# sourceMappingURL=index.cjs.js.map
