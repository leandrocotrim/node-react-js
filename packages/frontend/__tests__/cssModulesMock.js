const handler = { get: (_target, key) => (key === '__esModule' ? false : key) };
module.exports = new Proxy({}, handler);
