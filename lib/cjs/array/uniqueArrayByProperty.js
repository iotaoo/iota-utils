
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * @description: 对象数组中去重处理
 * @param array 数据源
 *  @param key 根据类型
 * @return T[]
 */
function uniqueArrayByProperty(array, key) {
    return array.reduce((acc, item) => {
        if (!acc.some((existingItem) => existingItem[key] === item[key])) {
            acc.push(item);
        }
        return acc;
    }, []);
}

exports.uniqueArrayByProperty = uniqueArrayByProperty;
