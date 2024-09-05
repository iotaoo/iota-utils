
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * @description: tree data -> 扁平树
 * @param origin 数据源
 * @return treedata
 */
function toFlatTree(origin) {
    return origin.reduce((res, item) => {
        const { children, ...i } = item;
        return res.concat(i, children && children.length ? toFlatTree(children) : []);
    }, []);
}

exports.toFlatTree = toFlatTree;
