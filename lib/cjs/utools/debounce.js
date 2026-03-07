
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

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

exports.debounce = debounce;
