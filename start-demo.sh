#!/bin/bash
# Bash script to start all micro-frontend applications
# Run this script from the root directory

echo "Starting Micro-Frontend Demo Applications..."
echo ""

# Start Container
echo "Starting Container (Port 2000)..."
cd container && npm run dev &
CONTAINER_PID=$!

sleep 3

# Start App-A
echo "Starting App-A (Port 3000)..."
cd ../app-a && npm run dev &
APP_A_PID=$!

sleep 3

# Start App-B
echo "Starting App-B (Port 4000)..."
cd ../app-b && npm run dev &
APP_B_PID=$!

sleep 3

# Start App-C
echo "Starting App-C (Port 5000)..."
cd ../app-c && npm run dev &
APP_C_PID=$!

sleep 3

echo ""
echo "All applications are starting!"
echo "Container: http://localhost:2000"
echo "App-A: http://localhost:3000"
echo "App-B: http://localhost:4000"
echo "App-C: http://localhost:5000"
echo ""
echo "Wait for all applications to finish building, then visit http://localhost:2000"
echo ""
echo "Press Ctrl+C to stop all applications"

# Wait for user interrupt
trap "kill $CONTAINER_PID $APP_A_PID $APP_B_PID $APP_C_PID; exit" INT
wait
