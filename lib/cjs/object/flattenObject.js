
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * 嵌套对象扁平
 */
const flattenObject = (obj, parentKey = "", res = {}) => {
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            const newKey = parentKey ? `${parentKey}.${key}` : key;
            if (typeof obj[key] === "object" && !Array.isArray(obj[key])) {
                // 递归扁平化对象
                flattenObject(obj[key], newKey, res);
            }
            else {
                res[newKey] = obj[key];
            }
        }
    }
    return res;
};
/**
 * { name: "zs", age: 12, ike: { fruit: "apply" } };
 * { name: "zs", age: 12, "like.fruit": "apply" };
 */

exports.flattenObject = flattenObject;
