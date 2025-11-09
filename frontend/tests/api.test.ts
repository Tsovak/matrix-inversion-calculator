import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { invertMatrix, checkHealth } from '../src/services/api';

// Mock fetch
global.fetch = vi.fn();

describe('API Service', () => {
  beforeEach(() => {
    fetch.mockClear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('invertMatrix', () => {
    it('should successfully invert a matrix', async () => {
      const mockResponse = {
        success: true,
        original: [[1, 2], [3, 4]],
        inverted: [[-2, 1], [1.5, -0.5]],
        determinant: -2,
        calculationTime: 10,
      };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await invertMatrix([[1, 2], [3, 4]], 4);

      expect(result).toEqual(mockResponse);
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/matrix/invert'),
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        })
      );
    });

    it('should handle API errors', async () => {
      const mockError = {
        error: 'Matrix is not invertible',
        errorCode: 'NON_INVERTIBLE_MATRIX',
      };

      fetch.mockResolvedValueOnce({
        ok: false,
        json: async () => mockError,
      });

      const result = await invertMatrix([[0, 0], [0, 0]], 4);

      expect(result.success).toBe(false);
      expect(result.error).toBe('Matrix is not invertible');
    });

    it('should handle network errors', async () => {
      fetch.mockRejectedValueOnce(new Error('Network error'));

      const result = await invertMatrix([[1, 2], [3, 4]], 4);

      expect(result.success).toBe(false);
      expect(result.errorCode).toBe('NETWORK_ERROR');
    });
  });

  describe('checkHealth', () => {
    it('should check health successfully', async () => {
      const mockHealth = {
        status: 'UP',
        timestamp: '2024-01-01T00:00:00Z',
      };

      fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockHealth,
      });

      const result = await checkHealth();

      expect(result.status).toBe('UP');
    });

    it('should handle health check failure', async () => {
      fetch.mockRejectedValueOnce(new Error('Service unavailable'));

      const result = await checkHealth();

      expect(result.status).toBe('DOWN');
    });
  });
});
