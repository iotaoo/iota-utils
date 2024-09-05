
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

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

exports.sleep = sleep;
