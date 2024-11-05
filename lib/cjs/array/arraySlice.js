
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * @description: 对数组进行切片
 * @param array 数据源
 *  @param len 切片的长度
 * @return TT[]
 */
const arraySlice = (array, len) => {
    const slicedArray = [];
    array.forEach((item, index) => {
        const chunkIndex = Math.floor(index / len);
        if (!slicedArray[chunkIndex]) {
            slicedArray[chunkIndex] = [];
        }
        slicedArray[chunkIndex].push(item);
    });
    return slicedArray;
};
// const arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
// arraySlice(arr, 4);

exports.arraySlice = arraySlice;
