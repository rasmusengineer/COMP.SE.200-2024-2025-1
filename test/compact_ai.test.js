import { expect } from 'chai';
import compact from '../src/compact.js';

describe('compact.js tests (AI assisted)', () => {
  it('removes all documented falsey values', () => {
    const input = [false, null, 0, '', undefined, NaN];

    const result = compact(input);

    expect(result).to.deep.equal([]);
  });

  it('returns an array containing only truthy values', () => {
    const input = [1, 2, 3];

    const result = compact(input);

    expect(result).to.deep.equal([1, 2, 3]);
  });

  it('removes falsey values and preserves truthy values', () => {
    const input = [0, 1, false, 2, '', 3];

    const result = compact(input);

    expect(result).to.deep.equal([1, 2, 3]);
  });

  it('preserves the order of remaining values', () => {
    const input = [null, 'a', false, 'b', 0, 'c'];

    const result = compact(input);

    expect(result).to.deep.equal(['a', 'b', 'c']);
  });

  it('returns an empty array when given an empty array', () => {
    const result = compact([]);

    expect(result).to.deep.equal([]);
  });

  it('returns an empty array when all values are falsey', () => {
    const input = [0, false, '', null, undefined, NaN];

    const result = compact(input);

    expect(result).to.deep.equal([]);
  });

  it('retains truthy non-primitive values', () => {
    const obj = {};
    const arr = [];
    const fn = () => {};

    const input = [0, obj, false, arr, null, fn];

    const result = compact(input);

    expect(result).to.deep.equal([obj, arr, fn]);
  });
});