import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@solidjs/testing-library';
import MatrixInput from '../src/components/MatrixInput';
import { createEmptyMatrix } from '../src/utils/matrixHelpers';

describe('MatrixInput', () => {
  it('should render matrix input component', () => {
    const mockOnMatrixChange = vi.fn();
    const mockOnSizeChange = vi.fn();

    render(() => (
      <MatrixInput
        matrix={createEmptyMatrix(3)}
        onMatrixChange={mockOnMatrixChange}
        size={3}
        onSizeChange={mockOnSizeChange}
      />
    ));

    expect(screen.getByLabelText('Select matrix size')).toBeInTheDocument();
    expect(screen.getByLabelText('Clear matrix')).toBeInTheDocument();
    expect(screen.getByLabelText('Fill with random values')).toBeInTheDocument();
  });

  it('should handle size change', () => {
    const mockOnMatrixChange = vi.fn();
    const mockOnSizeChange = vi.fn();

    render(() => (
      <MatrixInput
        matrix={createEmptyMatrix(3)}
        onMatrixChange={mockOnMatrixChange}
        size={3}
        onSizeChange={mockOnSizeChange}
      />
    ));

    const sizeSelect = screen.getByLabelText('Select matrix size');
    fireEvent.change(sizeSelect, { target: { value: '4' } });

    expect(mockOnSizeChange).toHaveBeenCalledWith(4);
  });

  it('should render correct number of cells', () => {
    const mockOnMatrixChange = vi.fn();
    const mockOnSizeChange = vi.fn();

    render(() => (
      <MatrixInput
        matrix={createEmptyMatrix(3)}
        onMatrixChange={mockOnMatrixChange}
        size={3}
        onSizeChange={mockOnSizeChange}
      />
    ));

    const inputs = screen.getAllByRole('textbox');
    expect(inputs).toHaveLength(9); // 3x3 matrix
  });
});
