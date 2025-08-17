#!/bin/bash

# Kubernetes Deployment Script
set -e

NAMESPACE="production"
IMAGE_TAG="latest"

echo "☸️  Starting Kubernetes deployment..."

# Create namespace if not exists
kubectl create namespace $NAMESPACE --dry-run=client -o yaml | kubectl apply -f -

# Create secrets
echo "Creating secrets..."
kubectl create secret generic waa-secrets \
  --from-literal=supabase-url=$NEXT_PUBLIC_SUPABASE_URL \
  --from-literal=supabase-anon-key=$NEXT_PUBLIC_SUPABASE_ANON_KEY \
  --namespace=$NAMESPACE \
  --dry-run=client -o yaml | kubectl apply -f -

# Build and push Docker image
echo "Building Docker image..."
docker build -t waa-web:$IMAGE_TAG .

# If using Docker Hub or registry
# docker tag waa-web:$IMAGE_TAG your-registry/waa-web:$IMAGE_TAG
# docker push your-registry/waa-web:$IMAGE_TAG

# Apply Kubernetes manifests
echo "Applying Kubernetes manifests..."
kubectl apply -f kubernetes/deployment.yaml

# Wait for rollout
echo "Waiting for deployment rollout..."
kubectl rollout status deployment/waa-web -n $NAMESPACE

# Get service URL
SERVICE_URL=$(kubectl get service waa-web-service -n $NAMESPACE -o jsonpath='{.status.loadBalancer.ingress[0].ip}')

echo "✅ Kubernetes deployment complete!"
echo "Application available at: http://$SERVICE_URL"