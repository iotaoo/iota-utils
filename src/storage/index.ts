/**
 * @web 环境下才能使用注册
 * 包含了storage 增删改查封装 存储监听等功能
 * 监听的方式使用的浏览器evet 事件模型
 */

export * from "./local";
export * from "./session";

// init envet storage change
const monitorLocalStorage = () => {
  let originalSetItem = localStorage.setItem;
  //重写setItem函数
  localStorage.setItem = function (key, newValue) {
    //创建setItemEvent事件
    let event = new Event("setLocal") as any;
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
    let event = new Event("setSessoin") as any;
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
