
(function(l, r) { if (!l || l.getElementById('livereloadscript')) return; r = l.createElement('script'); r.async = 1; r.src = '//' + (self.location.host || 'localhost').split(':')[0] + ':35729/livereload.js?snipver=1'; r.id = 'livereloadscript'; l.getElementsByTagName('head')[0].appendChild(r) })(self.document);
'use strict';

const awitto = async (promise) => {
    try {
        const result = await promise;
        return [null, result];
    }
    catch (error) {
        return [error, null];
    }
};

exports.awitto = awitto;
