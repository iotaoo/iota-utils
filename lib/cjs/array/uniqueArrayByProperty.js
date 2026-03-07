
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * @description: 对象数组中某个key 去重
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
// const obj = [
//   { id: 0, name: "张三", age: 12, sex: 1 },
//   { id: 1, name: "李四", age: 10, sex: 1 },
//   { id: 2, name: "王五", age: 12, sex: 1 },
//   { id: 3, name: "刘柳", age: 12, sex: 0 },
//   { id: 4, name: "七七", age: 11, sex: 0 },
//   { id: 5, name: "小巴", age: 12, sex: 0 },
//   { id: 6, name: "二哈", age: 13, sex: 1 },
//   { id: 7, name: "张狂", age: 15, sex: 1 },
//   { id: 3, name: "刘柳", age: 12, sex: 0 },
//   { id: 4, name: "七七", age: 11, sex: 0 },
// ];
// uniqueArrayByProperty(obj, "name");

exports.uniqueArrayByProperty = uniqueArrayByProperty;
