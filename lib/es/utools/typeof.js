
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
function getTypeof(value) {
    return Object.prototype.toString.call(value).slice(8, -1);
}
function isArray(value) {
    return getTypeof(value) === "Array";
}
function isBoolean(value) {
    return getTypeof(value) === "Boolean";
}
function isString(value) {
    return getTypeof(value) === "String";
}
function isNumber(value) {
    return getTypeof(value) === "Number";
}
function isObject(value) {
    return getTypeof(value) === "Object";
}
function isFunction(value) {
    return getTypeof(value) === "Function";
}
function isMap(value) {
    return getTypeof(value) === "Map";
}
function isSet(value) {
    return getTypeof(value) === "Set";
}
function isSymbol(value) {
    return getTypeof(value) === "Symbol";
}

export { getTypeof, isArray, isBoolean, isFunction, isMap, isNumber, isObject, isSet, isString, isSymbol };
