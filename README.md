# Micro-Frontend Architecture Demo

This is a demonstration of micro-frontend architecture based on Dream11's implementation, as described in their [blog post](https://blog.dream11engineering.com/how-to-convert-a-huge-frontend-monolith-to-a-micro-frontend-d37f47697235).

## Architecture Overview

The demo consists of four independent applications:

1. **Container Application** (Port 2000) - Routes and loads child applications dynamically
2. **App-A** (Port 3000) - E-Commerce module micro-frontend
3. **App-B** (Port 4000) - Task Management module micro-frontend
4. **App-C** (Port 5000) - Analytics Dashboard micro-frontend

## Key Features

- ✅ **Runtime Loading**: Child applications are loaded dynamically at runtime
- ✅ **Independent Deployment**: Each application can be developed, tested, and deployed separately
- ✅ **Route-Based Switching**: Applications are loaded based on URL routes
- ✅ **Asset Manifest**: Uses webpack-assets-manifest to track and load application assets
- ✅ **Proxy Server**: Container forwards requests to child applications
- ✅ **CORS Support**: Child applications support cross-origin requests

## Project Structure

```
demo/
├── container/          # Container application (Port 2000)
│   ├── src/
│   │   ├── App.js
│   │   ├── MicroFrontend.jsx
│   │   ├── ContainerRoute.jsx
│   │   └── index.js
│   ├── server.js
│   └── package.json
├── app-a/              # E-Commerce module (Port 3000)
│   ├── src/
│   │   ├── App.js
│   │   └── index.js
│   ├── server.js
│   └── package.json
└── app-b/              # Task Management module (Port 4000)
    ├── src/
    │   ├── App.js
    │   └── index.js
    ├── server.js
    └── package.json
```

## How It Works

### Container Application

The container application:
- Routes requests to child applications based on URL paths (`/app-a/*`, `/app-b/*`)
- Loads child application assets dynamically using asset manifests
- Proxies requests to child applications for assets and chunks
- Provides a unified navigation and layout

### Child Applications

Each child application:
- Exposes `render{AppName}` and `unmount{AppName}` functions on the window object
- Generates an `asset-manifest.json` file with all its assets
- Can run standalone or be loaded by the container
- Handles its own routing and state management

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies for Container:**
   ```bash
   cd container
   npm install
   ```

2. **Install dependencies for App-A:**
   ```bash
   cd ../app-a
   npm install
   ```

3. **Install dependencies for App-B:**
   ```bash
   cd ../app-b
   npm install
   ```

### Running the Applications

You need to run all three applications simultaneously. You have two options:

#### Option 1: Using Startup Scripts (Recommended)

**Windows (PowerShell):**
```powershell
.\start-demo.ps1
```

**Linux/Mac:**
```bash
chmod +x start-demo.sh
./start-demo.sh
```

#### Option 2: Manual Start (3 Terminal Windows)

**Terminal 1 - Container:**
```bash
cd container
npm run dev
```
Container will run on http://localhost:2000

**Terminal 2 - App-A:**
```bash
cd app-a
npm run dev
```
App-A will run on http://localhost:3000

**Terminal 3 - App-B:**
```bash
cd app-b
npm run dev
```
App-B will run on http://localhost:4000

**Terminal 4 - App-C:**
```bash
cd app-c
npm run dev
```
App-C will run on http://localhost:5000

> **Note**: See [QUICKSTART.md](./QUICKSTART.md) for detailed setup instructions and troubleshooting.

### Production Build

To build for production:

1. **Build Container:**
   ```bash
   cd container
   npm run build
   npm start
   ```

2. **Build App-A:**
   ```bash
   cd app-a
   npm run build
   npm start
   ```

3. **Build App-B:**
   ```bash
   cd app-b
   npm run build
   npm start
   ```

## How to Use

1. Start all three applications (Container, App-A, and App-B)
2. Navigate to http://localhost:2000
3. Use the navigation menu to switch between:
   - **Home**: Overview of the architecture
   - **App A**: E-Commerce module with dashboard, products, and about pages
   - **App B**: Task Management module with tasks, analytics, and settings

## Technical Implementation Details

### MicroFrontend Component

The `MicroFrontend.jsx` component:
- Fetches the asset manifest from the child application
- Dynamically loads the main JavaScript bundle
- Calls the mount function exposed by the child application
- Handles cleanup by calling the unmount function

### ContainerRoute Component

The `ContainerRoute.jsx` component:
- Integrates React Router with the child application's routing
- Passes history object to child applications for navigation
- Handles route matching for child applications

### Server Proxy

The container's `server.js`:
- Proxies requests matching `/app-a/*` to `http://localhost:3000`
- Proxies requests matching `/app-b/*` to `http://localhost:4000`
- Serves the container's static files

## Benefits of This Architecture

1. **Independent Development**: Teams can work on different applications without conflicts
2. **Independent Deployment**: Each application can be deployed separately
3. **Technology Flexibility**: Different applications can use different frameworks/versions
4. **Focused Testing**: Smaller scope for regression testing
5. **Faster CI/CD**: Smaller applications build and deploy faster

## Limitations

1. **Development Experience**: Need to run multiple applications during development
2. **Code Sharing**: Less code sharing between applications (by design)
3. **Bundle Size**: Potential for duplicate dependencies across applications

## References

- [Dream11 Engineering Blog Post](https://blog.dream11engineering.com/how-to-convert-a-huge-frontend-monolith-to-a-micro-frontend-d37f47697235)
- [Micro Frontends by Cam Jackson](https://martinfowler.com/articles/micro-frontends.html)
- [Webpack Assets Manifest](https://www.npmjs.com/package/webpack-assets-manifest)

## License

This is a demo project for educational purposes.
