/**
 * Utility functions for matrix operations and formatting.
 */

/**
 * Creates an empty matrix of given size.
 */
export function createEmptyMatrix(size: number): number[][] {
  return Array(size).fill(null).map(() => Array(size).fill(0));
}

/**
 * Creates a random matrix with values between -10 and 10.
 */
export function createRandomMatrix(size: number): number[][] {
  return Array(size).fill(null).map(() =>
    Array(size).fill(null).map(() =>
      Math.round((Math.random() * 20 - 10) * 10) / 10
    )
  );
}

/**
 * Creates an identity matrix of given size.
 */
export function createIdentityMatrix(size: number): number[][] {
  return Array(size).fill(null).map((_, i) =>
    Array(size).fill(null).map((_, j) => (i === j ? 1 : 0))
  );
}

/**
 * Validates a matrix cell value.
 */
export function isValidMatrixValue(value: string): boolean {
  if (value === '' || value === '-' || value === '.') {
    return true;
  }
  const num = parseFloat(value);
  return !isNaN(num) && isFinite(num);
}

/**
 * Parses a string value to a number, defaulting to 0 for invalid inputs.
 */
export function parseMatrixValue(value: string): number {
  if (value === '' || value === '-' || value === '.') {
    return 0;
  }
  const num = parseFloat(value);
  return isNaN(num) || !isFinite(num) ? 0 : num;
}

/**
 * Formats a number for display in the matrix.
 */
export function formatMatrixValue(value: number, precision: number = 4): string {
  if (typeof value !== 'number' || isNaN(value) || !isFinite(value)) {
    return '0';
  }

  // Round to precision
  const rounded = parseFloat(value.toFixed(precision));

  // Remove trailing zeros
  return rounded.toString();
}

/**
 * Converts a decimal to a fraction string (simple fractions only).
 */
export function toFraction(decimal: number): string {
  if (Number.isInteger(decimal)) {
    return decimal.toString();
  }

  const tolerance = 1.0e-6;
  let numerator = 1;
  let denominator = 1;
  let fraction = numerator / denominator;

  while (Math.abs(fraction - decimal) > tolerance) {
    if (fraction < decimal) {
      numerator++;
    } else {
      denominator++;
      numerator = Math.round(decimal * denominator);
    }
    fraction = numerator / denominator;

    if (denominator > 100) {
      // Give up on simple fractions
      return decimal.toFixed(4);
    }
  }

  if (denominator === 1) {
    return numerator.toString();
  }

  return `${numerator}/${denominator}`;
}

/**
 * Copies matrix data to clipboard as JSON.
 */
export async function copyMatrixToClipboard(matrix: number[][]): Promise<void> {
  const text = JSON.stringify(matrix, null, 2);
  await navigator.clipboard.writeText(text);
}

/**
 * Downloads matrix as a JSON file.
 */
export function downloadMatrixAsJSON(matrix: number[][], filename: string = 'matrix.json'): void {
  const blob = new Blob([JSON.stringify(matrix, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Downloads matrix as a CSV file.
 */
export function downloadMatrixAsCSV(matrix: number[][], filename: string = 'matrix.csv'): void {
  const csv = matrix.map(row => row.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
