/**
 * Utility functions for matrix operations and formatting.
 */

/**
 * Creates an empty matrix of given size.
 *
 * @param {number} size - Size of the square matrix
 * @returns {number[][]} Empty matrix
 */
export function createEmptyMatrix(size) {
  return Array(size).fill(null).map(() => Array(size).fill(0));
}

/**
 * Creates a random matrix with values between -10 and 10.
 *
 * @param {number} size - Size of the square matrix
 * @returns {number[][]} Random matrix
 */
export function createRandomMatrix(size) {
  return Array(size).fill(null).map(() =>
    Array(size).fill(null).map(() =>
      Math.round((Math.random() * 20 - 10) * 10) / 10
    )
  );
}

/**
 * Creates an identity matrix of given size.
 *
 * @param {number} size - Size of the square matrix
 * @returns {number[][]} Identity matrix
 */
export function createIdentityMatrix(size) {
  return Array(size).fill(null).map((_, i) =>
    Array(size).fill(null).map((_, j) => (i === j ? 1 : 0))
  );
}

/**
 * Validates a matrix cell value.
 *
 * @param {string} value - Value to validate
 * @returns {boolean} True if valid
 */
export function isValidMatrixValue(value) {
  if (value === '' || value === '-' || value === '.') {
    return true;
  }
  const num = parseFloat(value);
  return !isNaN(num) && isFinite(num);
}

/**
 * Parses a string value to a number, defaulting to 0 for invalid inputs.
 *
 * @param {string} value - Value to parse
 * @returns {number} Parsed number
 */
export function parseMatrixValue(value) {
  if (value === '' || value === '-' || value === '.') {
    return 0;
  }
  const num = parseFloat(value);
  return isNaN(num) || !isFinite(num) ? 0 : num;
}

/**
 * Formats a number for display in the matrix.
 *
 * @param {number} value - Value to format
 * @param {number} precision - Decimal places
 * @returns {string} Formatted value
 */
export function formatMatrixValue(value, precision = 4) {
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
 *
 * @param {number} decimal - Decimal value
 * @returns {string} Fraction representation or decimal
 */
export function toFraction(decimal) {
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
 *
 * @param {number[][]} matrix - Matrix to copy
 * @returns {Promise<void>}
 */
export async function copyMatrixToClipboard(matrix) {
  const text = JSON.stringify(matrix, null, 2);
  await navigator.clipboard.writeText(text);
}

/**
 * Downloads matrix as a JSON file.
 *
 * @param {number[][]} matrix - Matrix to download
 * @param {string} filename - Name of the file
 */
export function downloadMatrixAsJSON(matrix, filename = 'matrix.json') {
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
 *
 * @param {number[][]} matrix - Matrix to download
 * @param {string} filename - Name of the file
 */
export function downloadMatrixAsCSV(matrix, filename = 'matrix.csv') {
  const csv = matrix.map(row => row.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
