// ============================================================
// 2. DEPLOYMENT SCRIPTS
// ============================================================

// ========================================
// File: scripts/deploy-vercel.sh
// ========================================

#!/bin/bash

# Vercel Deployment Script
echo "🚀 Deploying to Vercel..."

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "Installing Vercel CLI..."
    npm i -g vercel
fi

# Build the project
echo "Building project..."
npm run build

# Deploy to Vercel
echo "Deploying..."
vercel --prod

echo "✅ Deployment complete!"