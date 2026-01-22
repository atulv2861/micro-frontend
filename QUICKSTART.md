# Quick Start Guide

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation (One-time setup)

Run these commands in order:

```bash
# Install Container dependencies
cd container
npm install
cd ..

# Install App-A dependencies
cd app-a
npm install
cd ..

# Install App-B dependencies
cd app-b
npm install
cd ..
```

## Running the Demo

### Option 1: Using Startup Scripts (Recommended)

**Windows (PowerShell):**
```powershell
.\start-demo.ps1
```

**Linux/Mac:**
```bash
chmod +x start-demo.sh
./start-demo.sh
```

### Option 2: Manual Start (3 Terminal Windows)

**Terminal 1 - Container:**
```bash
cd container
npm run dev
```

**Terminal 2 - App-A:**
```bash
cd app-a
npm run dev
```

**Terminal 3 - App-B:**
```bash
cd app-b
npm run dev
```

## Access the Application

Once all three applications are running:

1. Open your browser and navigate to: **http://localhost:2000**
2. You should see the container application's home page
3. Use the navigation menu to switch between:
   - **Home**: Overview page
   - **App A**: E-Commerce module
   - **App B**: Task Management module

## Troubleshooting

### Port Already in Use

If you get a "port already in use" error:
- Make sure no other applications are using ports 2000, 3000, or 4000
- Kill existing processes or change ports in the webpack.config.js files

### CORS Errors

If you see CORS errors:
- Make sure all three applications are running
- Check that the CORS headers are properly set in server.js files
- Verify the allowed origins match your setup

### Application Not Loading

If a child application doesn't load:
- Check the browser console for errors
- Verify the asset-manifest.json is accessible (e.g., http://localhost:3000/asset-manifest.json)
- Ensure the mount functions are properly exposed (renderAppA, renderAppB)

## What to Demonstrate

1. **Independent Applications**: Show that each app can run standalone
   - Visit http://localhost:3000 directly (App-A)
   - Visit http://localhost:4000 directly (App-B)

2. **Container Integration**: Show how the container loads apps dynamically
   - Navigate between apps in the container
   - Show that apps are loaded on-demand

3. **Route-Based Loading**: Show that different routes load different apps
   - `/app-a/*` loads App-A
   - `/app-b/*` loads App-B

4. **Independent Development**: Explain how teams can work on different apps
   - Each app has its own codebase
   - Each app can be deployed independently
   - Changes in one app don't affect others

## Architecture Highlights for Presentation

- **Container Application**: Routes and orchestrates child apps
- **Child Applications**: Independent React applications
- **Runtime Loading**: Apps loaded dynamically via asset manifests
- **Proxy Server**: Forwards requests to child applications
- **Mount/Unmount**: Clean lifecycle management
