
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * 将扁平对象恢复
 */
const unflattenObject = (obj) => {
    const result = {};
    for (let flatKey in obj) {
        if (obj.hasOwnProperty(flatKey)) {
            const keys = flatKey.split(".");
            keys.reduce((acc, key, index) => {
                if (index === keys.length - 1) {
                    acc[key] = obj[flatKey]; // 最后一级赋值
                }
                else {
                    acc[key] = acc[key] || {}; // 继续嵌套
                }
                return acc[key];
            }, result);
        }
    }
    return result;
};
/**
 * { name: "zs", age: 12, ike: { fruit: "apply" } };
 * { name: "zs", age: 12, "like.fruit": "apply" };
 */

exports.unflattenObject = unflattenObject;
