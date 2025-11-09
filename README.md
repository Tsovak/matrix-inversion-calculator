# Matrix Inversion Calculator

A modern Single Page Application (SPA) for calculating matrix inverses, built with **SolidJS** frontend and **Java Spring Boot** backend.

![Matrix Inversion Calculator](https://img.shields.io/badge/version-1.0.0-blue)
![Java](https://img.shields.io/badge/Java-21-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen)
![SolidJS](https://img.shields.io/badge/SolidJS-1.8.7-blue)

## Features

- 🎯 **Interactive Matrix Input**: Dynamic table input with validation for matrices from 2×2 to 1000×1000
- 🧮 **Precise Calculations**: Powered by Apache Commons Math library for accurate matrix inversion
- 📊 **Mathematical Notation**: Display results in proper mathematical formatting with matrix brackets
- 🎲 **Quick Fill Options**: Generate random matrices or identity matrices for testing
- 📋 **Export Results**: Copy to clipboard or download as JSON/CSV
- ⚡ **Fast Performance**: Optimized calculations with sub-second response times
- 🎨 **Modern UI**: Responsive design with beautiful gradients and smooth animations
- 🔍 **Comprehensive Testing**: 80%+ code coverage for both frontend and backend
- 🐳 **Docker Support**: Fully containerized with Docker Compose
- 📚 **API Documentation**: Interactive Swagger/OpenAPI documentation

## Table of Contents

- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [API Documentation](#api-documentation)
- [Development](#development)
- [Testing](#testing)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Technologies](#technologies)
- [Contributing](#contributing)

## Quick Start

### Prerequisites

- **Docker** and **Docker Compose** (recommended)
- OR:
  - **Java 21** for backend
  - **Node.js 20+** for frontend
  - **Make** (optional, for convenience commands)

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd matrix-inversion-calculator
   ```

2. **Build and run**
   ```bash
   make build
   make run
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8080
   - API Documentation: http://localhost:8080/api/swagger-ui.html

### Using Make Commands

```bash
# Show all available commands
make help

# Development mode with hot reload
make dev

# Run tests
make test

# View logs
make logs

# Stop services
make stop

# Clean up everything
make clean
```

### Manual Setup

#### Backend

```bash
cd backend
./gradlew bootRun
```

The backend will start on http://localhost:8080

#### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on http://localhost:3000

## Architecture

### System Architecture

```
┌─────────────┐         ┌─────────────┐         ┌──────────────────┐
│             │  HTTP   │             │  API    │                  │
│  Browser    │────────▶│  Frontend   │────────▶│     Backend      │
│  (User)     │◀────────│  (SolidJS)  │◀────────│  (Spring Boot)   │
│             │         │   :3000     │         │      :8080       │
└─────────────┘         └─────────────┘         └──────────────────┘
                                                          │
                                                          ▼
                                                 ┌────────────────┐
                                                 │ Apache Commons │
                                                 │      Math      │
                                                 └────────────────┘
```

### Component Architecture

#### Backend (Spring Boot)

- **Controller Layer**: REST endpoints for matrix operations
- **Service Layer**: Business logic and matrix inversion algorithms
- **Model Layer**: Request/response DTOs
- **Exception Handling**: Global exception handler for error responses

#### Frontend (SolidJS)

- **Components**: Reusable UI components (MatrixInput, MatrixOutput)
- **Services**: API communication layer
- **Utils**: Helper functions for matrix operations
- **State Management**: SolidJS signals for reactive state

## API Documentation

### POST `/api/matrix/invert`

Inverts a given square matrix.

**Request:**
```json
{
  "matrix": [
    [1, 2, 3],
    [0, 1, 4],
    [5, 6, 0]
  ],
  "precision": 4
}
```

**Success Response (200):**
```json
{
  "success": true,
  "original": [[1, 2, 3], [0, 1, 4], [5, 6, 0]],
  "inverted": [
    [-24, 18, 5],
    [20, -15, -4],
    [-5, 4, 1]
  ],
  "determinant": 1.0,
  "calculationTime": 15
}
```

**Error Response (400):**
```json
{
  "success": false,
  "error": "Matrix is not invertible (determinant ≈ 0)",
  "errorCode": "NON_INVERTIBLE_MATRIX"
}
```

### GET `/api/health`

Health check endpoint.

**Response:**
```json
{
  "status": "UP",
  "timestamp": "2024-01-01T12:00:00Z"
}
```

### Interactive API Documentation

Access the full interactive API documentation at:
- Swagger UI: http://localhost:8080/api/swagger-ui.html
- OpenAPI Spec: http://localhost:8080/api/v3/api-docs

## Development

### Backend Development

```bash
# Run backend locally
cd backend
./gradlew bootRun

# Run tests
./gradlew test

# Run tests with coverage
./gradlew test jacocoTestReport

# Build JAR
./gradlew build
```

### Frontend Development

```bash
# Run frontend locally
cd frontend
npm install
npm run dev

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Build for production
npm run build
```

### Hot Reload Development

For the best development experience with hot reload:

```bash
make dev
```

This starts both frontend and backend in development mode with automatic reloading.

## Testing

### Running All Tests

```bash
make test
```

### Backend Tests

```bash
make test-backend

# With coverage report
make test-coverage-backend
```

Coverage report: `backend/build/reports/jacoco/test/html/index.html`

**Test Coverage:**
- Unit tests for MatrixService
- Integration tests for controllers
- Edge case testing (singular matrices, invalid inputs, etc.)
- Target: 80%+ coverage

### Frontend Tests

```bash
make test-frontend

# With coverage report
make test-coverage-frontend
```

Coverage report: `frontend/coverage/index.html`

**Test Coverage:**
- Component rendering tests
- API service tests
- Utility function tests
- Target: 70%+ coverage

## Deployment

### Production Deployment with Docker

1. **Build production images**
   ```bash
   make build
   ```

2. **Run in production mode**
   ```bash
   make prod
   ```

3. **Check health**
   ```bash
   make health
   ```

### Environment Variables

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Configure the following variables:

```env
# Backend
BACKEND_PORT=8080
SPRING_PROFILES_ACTIVE=prod

# Frontend
FRONTEND_PORT=3000
VITE_API_URL=http://localhost:8080
```

### Docker Compose Override

For custom configurations, create `docker-compose.override.yml`:

```yaml
version: '3.8'
services:
  backend:
    environment:
      - CUSTOM_VAR=value
```

## Project Structure

```
matrix-inversion-calculator/
├── backend/                    # Spring Boot backend
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/matrix/
│   │   │   │   ├── controller/          # REST controllers
│   │   │   │   ├── service/             # Business logic
│   │   │   │   ├── model/               # DTOs
│   │   │   │   ├── exception/           # Exception handling
│   │   │   │   ├── config/              # Configuration
│   │   │   │   └── MatrixInversionApplication.java
│   │   │   └── resources/
│   │   │       └── application.yml
│   │   └── test/                        # Unit & integration tests
│   ├── build.gradle
│   └── Dockerfile
│
├── frontend/                   # SolidJS frontend
│   ├── src/
│   │   ├── components/                  # UI components
│   │   │   ├── MatrixInput.jsx
│   │   │   ├── MatrixOutput.jsx
│   │   │   └── Calculator.jsx
│   │   ├── services/                    # API services
│   │   │   └── api.js
│   │   ├── utils/                       # Helper functions
│   │   │   └── matrixHelpers.js
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── tests/                           # Unit tests
│   ├── package.json
│   ├── vite.config.js
│   ├── nginx.conf
│   └── Dockerfile
│
├── docker-compose.yml          # Production compose
├── docker-compose.dev.yml      # Development compose
├── Makefile                    # Build automation
├── .env.example                # Environment template
├── .gitignore
└── README.md
```

## Technologies

### Backend

- **Java 21**: Modern Java with latest features
- **Spring Boot 3.2.0**: Enterprise-grade framework
- **Spring Web MVC**: RESTful API development
- **Apache Commons Math 3.6.1**: Matrix operations library
- **Lombok**: Reduce boilerplate code
- **SpringDoc OpenAPI**: API documentation
- **JUnit 5**: Testing framework
- **Mockito**: Mocking framework
- **Gradle**: Build automation

### Frontend

- **SolidJS 1.8.7**: Reactive UI framework
- **Vite 5**: Fast build tool
- **Vitest**: Testing framework
- **Nginx**: Production web server

### DevOps

- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration
- **Make**: Task automation

## Performance

- **API Response Time**: < 500ms for 10×10 matrices
- **Frontend Bundle Size**: < 200KB (gzipped)
- **Frame Rate**: 60 FPS smooth animations
- **Memory Usage**: Optimized for minimal footprint

## Browser Support

Modern browsers (latest 2 versions):
- Chrome
- Firefox
- Safari
- Edge

## Accessibility

- WCAG 2.1 Level AA compliant
- Keyboard navigation support
- ARIA labels and roles
- Screen reader friendly

## Error Handling

The application handles various error scenarios:

1. **Non-invertible matrices** (determinant = 0)
2. **Invalid matrix dimensions** (non-square, out of range)
3. **Invalid values** (NaN, Infinity)
4. **Network errors**
5. **Server errors**

All errors are displayed with clear, user-friendly messages.

## Security

- Input validation and sanitization
- CORS configuration
- Security headers (X-Frame-Options, X-Content-Type-Options, etc.)
- No sensitive data exposure
- Rate limiting ready (configure as needed)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- **Backend**: Follow Java conventions, use Lombok
- **Frontend**: Use Prettier for formatting
- **Commits**: Use conventional commit messages

## License

This project is licensed under the MIT License.

## Support

For issues and questions:
- Create an issue on GitHub
- Check existing documentation
- Review API documentation

## Acknowledgments

- Apache Commons Math for matrix operations
- SolidJS team for the reactive framework
- Spring Boot team for the excellent framework

---

**Built with ❤️ using SolidJS and Spring Boot**
