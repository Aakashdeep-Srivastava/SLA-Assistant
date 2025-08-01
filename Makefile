# Makefile for SLA Docker Operations

.PHONY: help build up down logs clean dev prod restart

# Default target
help:
	@echo "Available commands:"
	@echo "  make build     - Build all Docker images"
	@echo "  make up        - Start all services in production mode"
	@echo "  make down      - Stop all services"
	@echo "  make logs      - View logs from all services"
	@echo "  make clean     - Remove all containers, images, and volumes"
	@echo "  make dev       - Start development environment"
	@echo "  make prod      - Start production environment"
	@echo "  make restart   - Restart all services"
	@echo "  make frontend  - Build and run only frontend"
	@echo "  make backend   - Build and run only backend"

# Build all images
build:
	docker-compose build

# Start production environment
up:
	docker-compose up -d

# Start development environment
dev:
	docker-compose -f docker-compose.dev.yml up -d

# Start production environment
prod:
	docker-compose up -d

# Stop all services
down:
	docker-compose down
	docker-compose -f docker-compose.dev.yml down

# View logs
logs:
	docker-compose logs -f

# Clean up everything
clean:
	docker-compose down -v --rmi all --remove-orphans
	docker-compose -f docker-compose.dev.yml down -v --rmi all --remove-orphans
	docker system prune -af

# Restart services
restart:
	docker-compose restart

# Frontend only
frontend:
	docker-compose up -d frontend

# Backend only
backend:
	docker-compose up -d backend

# Database operations
db-migrate:
	@echo "Run Supabase migrations manually in your Supabase dashboard"

# Health check
health:
	@echo "Checking service health..."
	@curl -f http://localhost:3000/health || echo "Backend unhealthy"
	@curl -f http://localhost:3001 || echo "Frontend unhealthy"