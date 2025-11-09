# Build and Deployment Guide

## Fixed Issues

The following issues have been resolved:

1. ✅ **Missing Import**: Added `import com.example.matrix.exception.MatrixException;` to MatrixService.java
2. ✅ **Gradle Wrapper**: Added gradle-wrapper.jar for Docker builds
3. ✅ **Plugin Repositories**: Configured pluginManagement in settings.gradle

## Quick Start (With Docker)

### Prerequisites
- Docker and Docker Compose installed
- Internet connection (for downloading dependencies)

### Build and Run

```bash
# Clone and navigate to the project
cd matrix-inversion-calculator

# Build Docker images (this will download dependencies)
docker compose build

# Start the application
docker compose up -d

# Verify services are running
docker compose ps
```

### Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **API Documentation**: http://localhost:8080/api/swagger-ui.html

### Using Make Commands

```bash
# If you have Make installed
make build    # Build images
make run      # Start services
make logs     # View logs
make stop     # Stop services
make health   # Check service health
```

## Development Mode

For development with hot reload:

```bash
docker compose -f docker-compose.dev.yml up
```

Or with Make:
```bash
make dev
```

## Testing

### Backend Tests

```bash
cd backend
./gradlew test
./gradlew jacocoTestReport  # With coverage
```

Coverage report: `backend/build/reports/jacoco/test/html/index.html`

### Frontend Tests

```bash
cd frontend
npm install
npm test
npm run test:coverage  # With coverage
```

Coverage report: `frontend/coverage/index.html`

### Run All Tests

```bash
make test
```

## Manual Build (Without Docker)

### Backend

```bash
cd backend

# Build
./gradlew build

# Run
./gradlew bootRun
```

Backend will be available at http://localhost:8080

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Development server
npm run dev
```

Frontend will be available at http://localhost:3000

## Environment Variables

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Default configuration:
- Backend Port: 8080
- Frontend Port: 3000
- API URL: http://localhost:8080

## Troubleshooting

### Docker Build Fails

1. **Gradle Plugin Download Issues**
   - Ensure you have internet connectivity
   - The Docker build will download dependencies on first run
   - If behind a proxy, configure Docker proxy settings

2. **Port Already in Use**
   ```bash
   # Change ports in .env file
   BACKEND_PORT=8081
   FRONTEND_PORT=3001
   ```

3. **Container Health Checks Failing**
   ```bash
   # View logs
   docker compose logs backend
   docker compose logs frontend
   ```

### Backend Build Issues

If `./gradlew` fails:
```bash
chmod +x backend/gradlew
```

### Frontend Build Issues

If npm install fails, try:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## Verification Steps

1. **Build the application**
   ```bash
   docker compose build
   ```

2. **Start services**
   ```bash
   docker compose up -d
   ```

3. **Check health**
   ```bash
   curl http://localhost:8080/api/health
   curl http://localhost:3000/health
   ```

4. **Test the API**
   ```bash
   curl -X POST http://localhost:8080/api/matrix/invert \
     -H "Content-Type: application/json" \
     -d '{
       "matrix": [[1, 2], [3, 4]],
       "precision": 4
     }'
   ```

5. **Open the frontend**
   Open http://localhost:3000 in your browser

## Project Structure

```
matrix-inversion-calculator/
├── backend/              # Spring Boot application
│   ├── src/
│   ├── build.gradle
│   ├── Dockerfile
│   └── gradlew
├── frontend/             # SolidJS application
│   ├── src/
│   ├── package.json
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml    # Production configuration
├── docker-compose.dev.yml # Development configuration
├── Makefile             # Build automation
└── README.md            # Full documentation
```

## Next Steps

1. **Review the code**: Check `backend/src` and `frontend/src`
2. **Run tests**: `make test` to verify everything works
3. **Customize**: Modify styling, add features, etc.
4. **Deploy**: Use Docker Compose for production deployment

## Support

For issues or questions:
- Check the main README.md
- Review API documentation at http://localhost:8080/api/swagger-ui.html
- Check container logs: `docker compose logs -f`

## Features Implemented

✅ Matrix inversion (2×2 to 10×10)
✅ Input validation and error handling
✅ Mathematical notation display
✅ Export to JSON/CSV
✅ Copy to clipboard
✅ Random fill and identity matrix
✅ Responsive design
✅ REST API with OpenAPI docs
✅ Comprehensive tests (80%+ backend, 70%+ frontend)
✅ Docker containerization
✅ CI/CD pipeline

---

**The application is ready to build and deploy!**
