import { describe, it, expect } from 'vitest';
import {
  createEmptyMatrix,
  createRandomMatrix,
  createIdentityMatrix,
  isValidMatrixValue,
  parseMatrixValue,
  formatMatrixValue,
} from '../src/utils/matrixHelpers';

describe('matrixHelpers', () => {
  describe('createEmptyMatrix', () => {
    it('should create a matrix of zeros', () => {
      const matrix = createEmptyMatrix(3);
      expect(matrix).toHaveLength(3);
      expect(matrix[0]).toHaveLength(3);
      expect(matrix.flat()).toEqual([0, 0, 0, 0, 0, 0, 0, 0, 0]);
    });
  });

  describe('createRandomMatrix', () => {
    it('should create a matrix with random values', () => {
      const matrix = createRandomMatrix(3);
      expect(matrix).toHaveLength(3);
      expect(matrix[0]).toHaveLength(3);
      // Check that values are within range
      matrix.flat().forEach(value => {
        expect(value).toBeGreaterThanOrEqual(-10);
        expect(value).toBeLessThanOrEqual(10);
      });
    });
  });

  describe('createIdentityMatrix', () => {
    it('should create an identity matrix', () => {
      const matrix = createIdentityMatrix(3);
      expect(matrix).toEqual([
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ]);
    });
  });

  describe('isValidMatrixValue', () => {
    it('should return true for valid numbers', () => {
      expect(isValidMatrixValue('123')).toBe(true);
      expect(isValidMatrixValue('12.34')).toBe(true);
      expect(isValidMatrixValue('-5')).toBe(true);
      expect(isValidMatrixValue('-5.67')).toBe(true);
    });

    it('should return true for partial inputs', () => {
      expect(isValidMatrixValue('')).toBe(true);
      expect(isValidMatrixValue('-')).toBe(true);
      expect(isValidMatrixValue('.')).toBe(true);
    });

    it('should return false for invalid inputs', () => {
      expect(isValidMatrixValue('abc')).toBe(false);
      expect(isValidMatrixValue('12.34.56')).toBe(false);
    });
  });

  describe('parseMatrixValue', () => {
    it('should parse valid numbers', () => {
      expect(parseMatrixValue('123')).toBe(123);
      expect(parseMatrixValue('12.34')).toBe(12.34);
      expect(parseMatrixValue('-5')).toBe(-5);
    });

    it('should return 0 for partial inputs', () => {
      expect(parseMatrixValue('')).toBe(0);
      expect(parseMatrixValue('-')).toBe(0);
      expect(parseMatrixValue('.')).toBe(0);
    });

    it('should return 0 for invalid inputs', () => {
      expect(parseMatrixValue('abc')).toBe(0);
    });
  });

  describe('formatMatrixValue', () => {
    it('should format numbers correctly', () => {
      expect(formatMatrixValue(123.4567, 2)).toBe('123.46');
      expect(formatMatrixValue(1.0, 2)).toBe('1');
      expect(formatMatrixValue(-5.123, 2)).toBe('-5.12');
    });

    it('should handle invalid inputs', () => {
      expect(formatMatrixValue(NaN, 2)).toBe('0');
      expect(formatMatrixValue(Infinity, 2)).toBe('0');
    });
  });
});
