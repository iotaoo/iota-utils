
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

var index = require('./storage/index.js');
var _typeof = require('./utools/typeof.js');
var sleep = require('./utools/sleep.js');
var copyText = require('./utools/copyText.js');
var debounce = require('./utools/debounce.js');
var throttle = require('./utools/throttle.js');
var downFile = require('./fileStream/downFile.js');
var downStream = require('./fileStream/downStream.js');
var toFlatTree = require('./datatree/toFlatTree.js');
var toTreeFlat = require('./datatree/toTreeFlat.js');
var findTreeNode = require('./datatree/findTreeNode.js');
var fuzzySearchTree = require('./datatree/fuzzySearchTree.js');
var deleteTreeNode = require('./datatree/deleteTreeNode.js');
var deepClone = require('./datatree/deepClone.js');
var generateUUID = require('./uuid/generateUUID.js');
var generateString = require('./uuid/generateString.js');
var local = require('./storage/local.js');
var session = require('./storage/session.js');



exports.monitorLocalStorage = index.monitorLocalStorage;
exports.monitorSessionStorage = index.monitorSessionStorage;
exports.getTypeof = _typeof.getTypeof;
exports.isArray = _typeof.isArray;
exports.isBoolean = _typeof.isBoolean;
exports.isFunction = _typeof.isFunction;
exports.isMap = _typeof.isMap;
exports.isNumber = _typeof.isNumber;
exports.isObject = _typeof.isObject;
exports.isSet = _typeof.isSet;
exports.isString = _typeof.isString;
exports.isSymbol = _typeof.isSymbol;
exports.sleep = sleep.sleep;
exports.copyText = copyText.copyText;
exports.debounce = debounce.debounce;
exports.throttle = throttle.throttle;
exports.downFile = downFile.downFile;
exports.downStream = downStream.downStream;
exports.toFlatTree = toFlatTree.toFlatTree;
exports.toTreeFlat = toTreeFlat.toTreeFlat;
exports.findTreeNode = findTreeNode.findTreeNode;
exports.fuzzySearchTree = fuzzySearchTree.fuzzySearchTree;
exports.deleteTreeNode = deleteTreeNode.deleteTreeNode;
exports.deepClone = deepClone.deepClone;
exports.generateUUID = generateUUID.generateUUID;
exports.generateString = generateString.generateString;
exports.getLocalStorage = local.getLocalStorage;
exports.removeLocalStorageKey = local.removeLocalStorageKey;
exports.setLocalStorage = local.setLocalStorage;
exports.getSessionStorage = session.getSessionStorage;
exports.removeSessionStorageKey = session.removeSessionStorageKey;
exports.setSessionStorage = session.setSessionStorage;
