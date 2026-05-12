#!/bin/bash
# build-frontend.sh - Simple script to prepare frontend for serving

echo "Creating frontend build..."

# Create the dist directory if it doesn't exist
mkdir -p frontend/dist

# Copy the HTML file to dist
cp frontend/src/index.html frontend/dist/ 2>/dev/null || echo "<!DOCTYPE html><html><head><title>Mini URL Shortener</title></head><body><div id='root'></div><script type='module' src='/src/main.jsx'></script></body></html>" > frontend/dist/index.html

echo "Frontend prepared in dist/ folder"