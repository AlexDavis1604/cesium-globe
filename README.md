# Cesium Globe Webapp

A modern web application built with Vite, React, and Cesium for displaying an interactive 3D globe.

## Features

- Interactive 3D globe using Cesium
- Modern React + TypeScript setup
- Vite for fast development and building
- Sample point visualization
- Full-screen globe viewer

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. The Cesium assets have already been copied to the public directory. If you need to copy them again:
   ```bash
   npm run setup-cesium
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run setup-cesium` - Copy Cesium assets to public directory

## Project Structure

```
cesium-globe/
├── public/
│   └── cesium/          # Cesium assets and workers
├── src/
│   ├── components/
│   │   └── CesiumGlobe.tsx  # Main Cesium globe component
│   ├── App.tsx          # Main app component
│   ├── App.css          # Global styles
│   └── main.tsx         # Entry point
├── scripts/
│   └── setup-cesium.js  # Asset setup script
└── vite.config.ts       # Vite configuration
```

## Customization

The globe can be customized by modifying the `CesiumGlobe.tsx` component:

- Add more entities (points, shapes, etc.)
- Change camera position
- Modify viewer options
- Add custom imagery layers
- Enable/disable specific controls

## Technologies Used

- **Vite** - Build tool and dev server
- **React** - UI framework
- **TypeScript** - Type safety
- **Cesium** - 3D globe and mapping library

## License

MIT