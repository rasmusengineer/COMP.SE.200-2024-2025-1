import { expect } from 'chai'
import capitalize from '../src/capitalize.js'

describe('capitalize.js tests (AI assisted)', () => {
  it('should capitalize an all-uppercase string', () => {
    expect(capitalize('FRED')).to.equal('Fred');
  });

  it('should capitalize an all-lowercase string', () => {
    expect(capitalize('fred')).to.equal('Fred');
  });

  it('should capitalize a mixed-case string', () => {
    expect(capitalize('fReD')).to.equal('Fred');
  });

  it('should leave the first character uppercase and lowercase the rest', () => {
    expect(capitalize('FRed')).to.equal('Fred');
  });

  it('should handle an empty string', () => {
    expect(capitalize('')).to.equal('');
  });

  it('should handle a single lowercase character', () => {
    expect(capitalize('a')).to.equal('A');
  });

  it('should handle a single uppercase character', () => {
    expect(capitalize('A')).to.equal('A');
  });

  it('should preserve non-alphabetic leading characters', () => {
    expect(capitalize('123ABC')).to.equal('123abc');
  });

  it('should lowercase alphabetic characters after a non-alphabetic prefix', () => {
    expect(capitalize('!HELLO')).to.equal('!hello');
  });
});