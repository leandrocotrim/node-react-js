const { pipe, compose, curry, memoize, groupBy, sortBy, chunk, pick, omit, pipeAsync } = require('../src/utils/fp');

describe('pipe', () => {
  it('applies functions left to right', () => {
    const add1 = (x) => x + 1;
    const double = (x) => x * 2;
    const result = pipe(add1, double)(3); // (3+1)*2 = 8
    expect(result).toBe(8);
  });

  it('returns value unchanged with no functions', () => {
    expect(pipe()(42)).toBe(42);
  });
});

describe('compose', () => {
  it('applies functions right to left', () => {
    const add1 = (x) => x + 1;
    const double = (x) => x * 2;
    const result = compose(add1, double)(3); // (3*2)+1 = 7
    expect(result).toBe(7);
  });
});

describe('curry', () => {
  it('allows partial application', () => {
    const add = curry((a, b) => a + b);
    expect(add(1)(2)).toBe(3);
    expect(add(1, 2)).toBe(3);
  });

  it('works with arity 3', () => {
    const sum3 = curry((a, b, c) => a + b + c);
    expect(sum3(1)(2)(3)).toBe(6);
    expect(sum3(1, 2)(3)).toBe(6);
  });
});

describe('memoize', () => {
  it('caches function results', () => {
    let callCount = 0;
    const expensiveFn = memoize((n) => { callCount += 1; return n * 2; });
    expect(expensiveFn(5)).toBe(10);
    expect(expensiveFn(5)).toBe(10);
    expect(callCount).toBe(1); // called once, second hit from cache
  });
});

describe('groupBy', () => {
  it('groups items by key function', () => {
    const items = [
      { type: 'fruit', name: 'apple' },
      { type: 'veggie', name: 'carrot' },
      { type: 'fruit', name: 'banana' },
    ];
    const result = groupBy((i) => i.type)(items);
    expect(result.fruit).toHaveLength(2);
    expect(result.veggie).toHaveLength(1);
  });
});

describe('chunk', () => {
  it('splits array into chunks of given size', () => {
    expect(chunk(2)([1, 2, 3, 4, 5])).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('handles empty array', () => {
    expect(chunk(3)([])).toEqual([]);
  });
});

describe('pick', () => {
  it('extracts specified keys', () => {
    const obj = { a: 1, b: 2, c: 3 };
    expect(pick(['a', 'c'])(obj)).toEqual({ a: 1, c: 3 });
  });

  it('ignores missing keys', () => {
    expect(pick(['a', 'z'])({ a: 1 })).toEqual({ a: 1 });
  });
});

describe('omit', () => {
  it('removes specified keys', () => {
    expect(omit(['b'])({ a: 1, b: 2, c: 3 })).toEqual({ a: 1, c: 3 });
  });
});

describe('pipeAsync', () => {
  it('chains async functions left to right', async () => {
    const addAsync = async (x) => x + 1;
    const doubleAsync = async (x) => x * 2;
    const result = await pipeAsync(addAsync, doubleAsync)(3);
    expect(result).toBe(8);
  });

  it('works with mix of sync and async', async () => {
    const sync = (x) => x + 10;
    const asyncFn = async (x) => x * 3;
    const result = await pipeAsync(sync, asyncFn)(5); // (5+10)*3 = 45
    expect(result).toBe(45);
  });
});
