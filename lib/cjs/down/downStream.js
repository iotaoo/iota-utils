
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

var downFile = require('./downFile.js');

/**
 * @description: 拉流下载方法
 * @param path 下载url
 * @param defaultName 匹配请求如果没有使用名称
 * @param token 鉴权 Authorization
 * @param params 参数 object
 */
const downStream = (path, defaultName, token, params) => {
    // 处理查询参数
    const queryParams = new URLSearchParams(params).toString();
    const urlWithParams = queryParams ? `${path}?${queryParams}` : path;
    const xhr = new XMLHttpRequest();
    xhr.open("GET", urlWithParams);
    xhr.responseType = "blob";
    if (token)
        xhr.setRequestHeader("Authorization", token);
    xhr.onload = function () {
        if (xhr.status === 200 || xhr.status === 304) {
            let filename;
            if (defaultName) {
                filename = defaultName;
            }
            else {
                // 从 Content-Disposition 中提取文件名
                const disposition = xhr.getResponseHeader("Content-Disposition");
                if (disposition && disposition.indexOf("attachment") !== -1) {
                    const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
                    const matches = filenameRegex.exec(disposition);
                    if (matches != null && matches[1]) {
                        filename = matches[1].replace(/['"]/g, "");
                    }
                }
            }
            // 下载文件
            downFile.downFile(this.response, filename);
        }
        else {
            console.error(`Failed to download file. Status: ${xhr.status}`);
        }
    };
    xhr.onerror = function () {
        console.error("Request failed.");
    };
    xhr.send();
};

exports.downStream = downStream;
