// ============================================================
// 2. DEPLOYMENT SCRIPTS
// ============================================================

// ========================================
// File: scripts/deploy-netlify.sh
// ========================================

#!/bin/bash

# Netlify Deployment Script
echo "🚀 Deploying to Netlify..."

# Check if Netlify CLI is installed
if ! command -v netlify &> /dev/null; then
    echo "Installing Netlify CLI..."
    npm i -g netlify-cli
fi

# Build the project
echo "Building project..."
npm run build

# Deploy to Netlify
echo "Deploying..."
netlify deploy --prod --dir=.next

echo "✅ Deployment complete!"