.PHONY: help build run test test-frontend test-backend clean dev prod logs stop restart health

# Default target
.DEFAULT_GOAL := help

# Colors for output
CYAN := \033[0;36m
GREEN := \033[0;32m
YELLOW := \033[0;33m
NC := \033[0m # No Color

help: ## Show this help message
	@echo "$(CYAN)Matrix Inversion Calculator - Available Commands$(NC)"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(GREEN)%-20s$(NC) %s\n", $$1, $$2}'
	@echo ""

build: ## Build all Docker images
	@echo "$(CYAN)Building Docker images...$(NC)"
	docker-compose build
	@echo "$(GREEN)Build complete!$(NC)"

run: ## Run in production mode with docker-compose
	@echo "$(CYAN)Starting services in production mode...$(NC)"
	docker-compose up -d
	@echo "$(GREEN)Services started!$(NC)"
	@echo "Frontend: http://localhost:3000"
	@echo "Backend: http://localhost:8080"
	@echo "API Docs: http://localhost:8080/api/swagger-ui.html"

dev: ## Run in development mode with hot reload
	@echo "$(CYAN)Starting services in development mode...$(NC)"
	docker-compose -f docker-compose.dev.yml up
	@echo "$(GREEN)Development services started!$(NC)"

prod: build run ## Build and run in production mode

test: test-backend test-frontend ## Run all tests

test-backend: ## Run backend tests only
	@echo "$(CYAN)Running backend tests...$(NC)"
	cd backend && ./gradlew test
	@echo "$(GREEN)Backend tests complete!$(NC)"

test-frontend: ## Run frontend tests only
	@echo "$(CYAN)Running frontend tests...$(NC)"
	cd frontend && npm install && npm test
	@echo "$(GREEN)Frontend tests complete!$(NC)"

test-coverage-backend: ## Run backend tests with coverage report
	@echo "$(CYAN)Running backend tests with coverage...$(NC)"
	cd backend && ./gradlew test jacocoTestReport
	@echo "$(GREEN)Coverage report generated at: backend/build/reports/jacoco/test/html/index.html$(NC)"

test-coverage-frontend: ## Run frontend tests with coverage report
	@echo "$(CYAN)Running frontend tests with coverage...$(NC)"
	cd frontend && npm install && npm run test:coverage
	@echo "$(GREEN)Coverage report generated at: frontend/coverage/index.html$(NC)"

clean: ## Clean build artifacts and stop containers
	@echo "$(CYAN)Cleaning up...$(NC)"
	docker-compose down -v --remove-orphans
	docker-compose -f docker-compose.dev.yml down -v --remove-orphans
	cd backend && ./gradlew clean || true
	cd frontend && rm -rf node_modules dist coverage || true
	@echo "$(GREEN)Cleanup complete!$(NC)"

logs: ## Show container logs
	docker-compose logs -f

logs-backend: ## Show backend container logs
	docker-compose logs -f backend

logs-frontend: ## Show frontend container logs
	docker-compose logs -f frontend

stop: ## Stop all containers
	@echo "$(CYAN)Stopping services...$(NC)"
	docker-compose down
	docker-compose -f docker-compose.dev.yml down
	@echo "$(GREEN)Services stopped!$(NC)"

restart: stop run ## Restart all services

health: ## Check health of services
	@echo "$(CYAN)Checking service health...$(NC)"
	@echo "Backend health:"
	@curl -f http://localhost:8080/api/health || echo "$(YELLOW)Backend not healthy$(NC)"
	@echo "\nFrontend health:"
	@curl -f http://localhost:3000/health || echo "$(YELLOW)Frontend not healthy$(NC)"

ps: ## Show running containers
	docker-compose ps

shell-backend: ## Open shell in backend container
	docker-compose exec backend /bin/sh

shell-frontend: ## Open shell in frontend container
	docker-compose exec frontend /bin/sh

install-backend: ## Install backend dependencies
	cd backend && ./gradlew build -x test

install-frontend: ## Install frontend dependencies
	cd frontend && npm install

install: install-backend install-frontend ## Install all dependencies

format-backend: ## Format backend code
	cd backend && ./gradlew spotlessApply || echo "Spotless not configured"

build-backend: ## Build backend only
	@echo "$(CYAN)Building backend...$(NC)"
	cd backend && ./gradlew build
	@echo "$(GREEN)Backend build complete!$(NC)"

build-frontend: ## Build frontend only
	@echo "$(CYAN)Building frontend...$(NC)"
	cd frontend && npm install && npm run build
	@echo "$(GREEN)Frontend build complete!$(NC)"

run-backend-local: ## Run backend locally (without Docker)
	@echo "$(CYAN)Running backend locally...$(NC)"
	cd backend && ./gradlew bootRun

run-frontend-local: ## Run frontend locally (without Docker)
	@echo "$(CYAN)Running frontend locally...$(NC)"
	cd frontend && npm install && npm run dev
