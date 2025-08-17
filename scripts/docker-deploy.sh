// ========================================
// File: scripts/docker-deploy.sh
// ========================================

#!/bin/bash

# Docker Deployment Script
set -e

echo "🐳 Starting Docker deployment..."

# Load environment variables
if [ -f .env.local ]; then
    export $(cat .env.local | grep -v '^#' | xargs)
fi

# Build Docker image
echo "Building Docker image..."
docker-compose build --no-cache

# Stop existing containers
echo "Stopping existing containers..."
docker-compose down

# Start new containers
echo "Starting new containers..."
docker-compose up -d

# Check health
echo "Checking application health..."
sleep 10
curl -f http://localhost:3000/api/health || exit 1

echo "✅ Docker deployment complete!"
echo "Application running at http://localhost:3000"
