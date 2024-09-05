
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

/**
 * @description: 过滤筛选树 -- search tree
 * @param origin 数据源
 * @param id
 * @return new tree data  纯函数
 */
function deleteTreeNode(origin, id, key = "id") {
    return origin.filter((node) => {
        if (node.children) {
            node.children = deleteTreeNode(node.children, id, key);
        }
        return node[key] !== id;
    });
}

exports.deleteTreeNode = deleteTreeNode;
