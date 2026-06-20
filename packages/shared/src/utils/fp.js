/**
 * Functional programming utilities — demonstrating the functional paradigm.
 * All functions are pure (no side effects, no mutation).
 */

/**
 * pipe: left-to-right composition.
 * pipe(f, g, h)(x) === h(g(f(x)))
 */
const pipe = (...fns) => (value) => fns.reduce((acc, fn) => fn(acc), value);

/**
 * compose: right-to-left composition.
 * compose(f, g, h)(x) === f(g(h(x)))
 */
const compose = (...fns) => (value) => fns.reduceRight((acc, fn) => fn(acc), value);

/**
 * curry: converts f(a, b, c) into f(a)(b)(c)
 */
const curry = (fn) => {
  const arity = fn.length;
  return function curried(...args) {
    if (args.length >= arity) return fn(...args);
    return (...moreArgs) => curried(...args, ...moreArgs);
  };
};

/**
 * memoize: caches results of pure functions by argument key
 */
const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};

/**
 * groupBy: group array items by a key function (functional, no mutation)
 */
const groupBy = curry((keyFn, arr) =>
  arr.reduce((groups, item) => {
    const key = keyFn(item);
    return { ...groups, [key]: [...(groups[key] ?? []), item] };
  }, {}),
);

/**
 * sortBy: sort array by comparator without mutating (returns new array)
 */
const sortBy = curry((comparator, arr) => [...arr].sort(comparator));

/**
 * chunk: split array into chunks of given size
 */
const chunk = curry((size, arr) =>
  arr.reduce((chunks, item, i) => {
    const chunkIndex = Math.floor(i / size);
    const current = chunks[chunkIndex] ?? [];
    return [...chunks.slice(0, chunkIndex), [...current, item]];
  }, []),
);

/**
 * pick: extract subset of object keys immutably
 */
const pick = curry((keys, obj) =>
  keys.reduce((acc, key) => (Object.prototype.hasOwnProperty.call(obj, key) ? { ...acc, [key]: obj[key] } : acc), {}),
);

/**
 * omit: remove keys from object immutably
 */
const omit = curry((keys, obj) =>
  Object.fromEntries(Object.entries(obj).filter(([k]) => !keys.includes(k))),
);

/**
 * pipeAsync: async version of pipe — supports async functions in the chain
 */
const pipeAsync = (...fns) => (value) =>
  fns.reduce((acc, fn) => Promise.resolve(acc).then(fn), value);

module.exports = { pipe, compose, curry, memoize, groupBy, sortBy, chunk, pick, omit, pipeAsync };
