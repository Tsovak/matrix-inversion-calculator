# Contributing to Matrix Inversion Calculator

Thank you for considering contributing to the Matrix Inversion Calculator! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Process](#development-process)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Testing Guidelines](#testing-guidelines)
- [Commit Messages](#commit-messages)

## Code of Conduct

This project adheres to a code of conduct. By participating, you are expected to uphold this code:

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive criticism
- Accept responsibility for mistakes

## Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/matrix-inversion-calculator.git
   cd matrix-inversion-calculator
   ```

2. **Set up development environment**
   ```bash
   make dev
   ```

3. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Process

### Backend Development

1. Make changes in `backend/src/main/java/`
2. Add tests in `backend/src/test/java/`
3. Run tests: `make test-backend`
4. Ensure coverage remains above 80%

### Frontend Development

1. Make changes in `frontend/src/`
2. Add tests in `frontend/tests/`
3. Run tests: `make test-frontend`
4. Ensure coverage remains above 70%

## Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new features
3. **Ensure all tests pass**
   ```bash
   make test
   ```

4. **Update README.md** if adding features
5. **Create pull request** with description of changes

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] All tests pass
- [ ] Added new tests
- [ ] Tested manually

## Checklist
- [ ] Code follows project style
- [ ] Self-reviewed code
- [ ] Commented complex code
- [ ] Updated documentation
```

## Coding Standards

### Java (Backend)

- Follow Java naming conventions
- Use Lombok for boilerplate reduction
- Document public methods with Javadoc
- Keep methods small and focused
- Use meaningful variable names

```java
/**
 * Inverts a matrix.
 *
 * @param matrix The matrix to invert
 * @return Inverted matrix
 * @throws NonInvertibleMatrixException if matrix cannot be inverted
 */
public double[][] invert(double[][] matrix) {
    // Implementation
}
```

### JavaScript (Frontend)

- Use JSDoc for documentation
- Follow SolidJS best practices
- Use functional components
- Keep components small and reusable

```javascript
/**
 * Matrix input component.
 *
 * @param {Object} props
 * @param {number[][]} props.matrix - Current matrix
 * @param {Function} props.onChange - Change handler
 */
export default function MatrixInput(props) {
    // Implementation
}
```

## Testing Guidelines

### Backend Tests

- Write unit tests for all service methods
- Write integration tests for controllers
- Test edge cases and error conditions
- Aim for 80%+ coverage

```java
@Test
void testInvertIdentityMatrix() {
    double[][] identity = {{1, 0}, {0, 1}};
    MatrixResponse response = service.invertMatrix(
        new MatrixRequest(identity, 4)
    );
    assertTrue(response.isSuccess());
}
```

### Frontend Tests

- Test component rendering
- Test user interactions
- Test API integration (mocked)
- Aim for 70%+ coverage

```javascript
it('should render matrix input', () => {
    render(() => <MatrixInput matrix={[[0]]} />);
    expect(screen.getByRole('grid')).toBeInTheDocument();
});
```

## Commit Messages

Use conventional commit format:

```
type(scope): subject

body

footer
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Formatting
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance

### Examples

```
feat(backend): add matrix determinant calculation

Implemented determinant calculation using Apache Commons Math.
Added tests for various matrix sizes.

Closes #123
```

```
fix(frontend): resolve matrix input validation bug

Fixed issue where negative numbers were not accepted.

Fixes #456
```

## Questions?

Feel free to open an issue for any questions or clarifications needed.

Thank you for contributing! 🎉
