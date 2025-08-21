
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * 监控浏览器存储变化
 * @description 监听并增强 localStorage 和 sessionStorage 的变更事件
 * @param options - 监听器配置选项
 * @returns 清理函数
 * @example
 * const cleanup = monitorStorage({ type: 'both' });
 * window.addEventListener('local', e => console.log(e));
 * window.addEventListener('session', e => console.log(e));
 * cleanup();
 */
const monitorStorage = (options = {}) => {
    const { type = 'both', emitUnchanged = false, onError = console.error } = options;
    const enhanceStorage = (storage, type) => {
        const original = {
            setItem: storage.setItem.bind(storage),
            removeItem: storage.removeItem.bind(storage),
            clear: storage.clear.bind(storage)
        };
        const createEvent = (key, newValue, oldValue = null) => {
            const event = new Event(type);
            event.key = key;
            event.newValue = newValue;
            event.oldValue = oldValue;
            event.storageArea = type;
            return event;
        };
        const dispatchStorageEvent = (event) => {
            try {
                window.dispatchEvent(event);
            }
            catch (error) {
                onError(error);
            }
        };
        // 增强 setItem
        storage.setItem = (key, value) => {
            const oldValue = storage.getItem(key);
            if (!emitUnchanged && oldValue === value) {
                return original.setItem(key, value);
            }
            original.setItem(key, value);
            dispatchStorageEvent(createEvent(key, value, oldValue));
        };
        // 增强 removeItem
        storage.removeItem = (key) => {
            const oldValue = storage.getItem(key);
            original.removeItem(key);
            dispatchStorageEvent(createEvent(key, '', oldValue));
        };
        // 增强 clear
        storage.clear = () => {
            original.clear();
            dispatchStorageEvent(createEvent('', ''));
        };
        return original;
    };
    const enhanced = {
        local: type === 'local' || type === 'both'
            ? enhanceStorage(localStorage, 'local')
            : null,
        session: type === 'session' || type === 'both'
            ? enhanceStorage(sessionStorage, 'session')
            : null
    };
    // 返回清理函数
    return () => {
        if (enhanced.local) {
            Object.assign(localStorage, enhanced.local);
        }
        if (enhanced.session) {
            Object.assign(sessionStorage, enhanced.session);
        }
    };
};

exports.monitorStorage = monitorStorage;
