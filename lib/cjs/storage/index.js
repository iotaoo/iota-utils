
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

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

exports.monitorLocalStorage = monitorLocalStorage;
exports.monitorSessionStorage = monitorSessionStorage;
