#!/bin/bash

echo "========================================"
echo "Final Code Quality Verification"
echo "========================================"
echo ""

ERRORS=0

echo "1. Checking Java file structure..."
# Count Java files
JAVA_FILES=$(find backend/src -name "*.java" | wc -l)
echo "   Found $JAVA_FILES Java files"

# Check for basic Java syntax issues
echo "   Checking for common syntax issues..."

# Check all files have package declarations
for file in backend/src/main/java/**/*.java; do
    if [ -f "$file" ]; then
        if ! grep -q "^package " "$file"; then
            echo "   ERROR: Missing package declaration in $file"
            ERRORS=$((ERRORS + 1))
        fi
    fi
done

# Check for unclosed braces in Java files
for file in $(find backend/src -name "*.java"); do
    OPEN=$(grep -o "{" "$file" | wc -l)
    CLOSE=$(grep -o "}" "$file" | wc -l)
    if [ "$OPEN" -ne "$CLOSE" ]; then
        echo "   ERROR: Unmatched braces in $file (open: $OPEN, close: $CLOSE)"
        ERRORS=$((ERRORS + 1))
    fi
done

if [ $ERRORS -eq 0 ]; then
    echo "   ✓ Java structure looks good"
fi
echo ""

echo "2. Checking critical imports..."
# Check MatrixService has MatrixException import
if grep -q "import com.example.matrix.exception.MatrixException;" backend/src/main/java/com/example/matrix/service/MatrixService.java; then
    echo "   ✓ MatrixException import present"
else
    echo "   ERROR: MatrixException import missing"
    ERRORS=$((ERRORS + 1))
fi

# Check MatrixService has all required imports
REQUIRED_IMPORTS=(
    "InvalidMatrixException"
    "NonInvertibleMatrixException"
    "MatrixRequest"
    "MatrixResponse"
    "org.apache.commons.math3"
)

for imp in "${REQUIRED_IMPORTS[@]}"; do
    if grep -q "import.*${imp}" backend/src/main/java/com/example/matrix/service/MatrixService.java; then
        echo "   ✓ $imp import present"
    else
        echo "   ERROR: $imp import missing"
        ERRORS=$((ERRORS + 1))
    fi
done
echo ""

echo "3. Checking Gradle configuration..."
# Check settings.gradle has pluginManagement first
FIRST_LINE=$(head -n 1 backend/settings.gradle)
if [[ "$FIRST_LINE" == *"pluginManagement"* ]]; then
    echo "   ✓ pluginManagement block is first"
else
    echo "   ERROR: pluginManagement must be first line in settings.gradle"
    ERRORS=$((ERRORS + 1))
fi

# Check build.gradle has required dependencies
GRADLE_DEPS=(
    "spring-boot-starter-web"
    "commons-math3"
    "lombok"
    "spring-boot-starter-test"
)

for dep in "${GRADLE_DEPS[@]}"; do
    if grep -q "$dep" backend/build.gradle; then
        echo "   ✓ Dependency $dep configured"
    else
        echo "   ERROR: Missing dependency $dep"
        ERRORS=$((ERRORS + 1))
    fi
done
echo ""

echo "4. Checking frontend files..."
# Check package.json
if [ -f "frontend/package.json" ]; then
    if grep -q "solid-js" frontend/package.json; then
        echo "   ✓ SolidJS dependency present"
    else
        echo "   ERROR: SolidJS dependency missing"
        ERRORS=$((ERRORS + 1))
    fi

    if grep -q "vite" frontend/package.json; then
        echo "   ✓ Vite dependency present"
    else
        echo "   ERROR: Vite dependency missing"
        ERRORS=$((ERRORS + 1))
    fi
fi

# Check JSX files exist
JSX_FILES=$(find frontend/src -name "*.jsx" | wc -l)
echo "   Found $JSX_FILES JSX component files"

if [ $JSX_FILES -lt 4 ]; then
    echo "   WARNING: Expected at least 4 JSX files"
fi
echo ""

echo "5. Checking Docker configuration..."
# Backend Dockerfile
if grep -q "FROM gradle" backend/Dockerfile && grep -q "FROM eclipse-temurin:21-jre" backend/Dockerfile; then
    echo "   ✓ Backend multi-stage Dockerfile correct"
else
    echo "   ERROR: Backend Dockerfile structure issue"
    ERRORS=$((ERRORS + 1))
fi

# Frontend Dockerfile
if grep -q "FROM node" frontend/Dockerfile && grep -q "FROM nginx" frontend/Dockerfile; then
    echo "   ✓ Frontend multi-stage Dockerfile correct"
else
    echo "   ERROR: Frontend Dockerfile structure issue"
    ERRORS=$((ERRORS + 1))
fi

# Docker compose
if grep -q "backend:" docker-compose.yml && grep -q "frontend:" docker-compose.yml; then
    echo "   ✓ Docker Compose configuration present"
else
    echo "   ERROR: Docker Compose missing services"
    ERRORS=$((ERRORS + 1))
fi
echo ""

echo "6. Checking test files..."
TEST_FILES=$(find backend/src/test -name "*Test.java" | wc -l)
echo "   Found $TEST_FILES backend test files"

if [ $TEST_FILES -lt 3 ]; then
    echo "   WARNING: Expected at least 3 test files"
fi

FRONTEND_TESTS=$(find frontend/tests -name "*.test.*" | wc -l)
echo "   Found $FRONTEND_TESTS frontend test files"

if [ $FRONTEND_TESTS -lt 3 ]; then
    echo "   WARNING: Expected at least 3 frontend test files"
fi
echo ""

echo "7. Checking documentation..."
DOCS=(
    "README.md"
    "BUILD_GUIDE.md"
    "CONTRIBUTING.md"
)

for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo "   ✓ $doc exists"
    else
        echo "   WARNING: $doc missing"
    fi
done
echo ""

echo "========================================"
if [ $ERRORS -eq 0 ]; then
    echo "✓ All checks passed!"
    echo "========================================"
    echo ""
    echo "The code is ready to build with Docker:"
    echo "  docker compose build"
    echo "  docker compose up -d"
    echo ""
    echo "Note: Builds require internet access to download dependencies."
    exit 0
else
    echo "✗ Found $ERRORS error(s)"
    echo "========================================"
    exit 1
fi
