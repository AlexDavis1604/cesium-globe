import React, { useEffect, useRef } from 'react';
import * as Cesium from 'cesium';

// Set Cesium base URL
(window as any).CESIUM_BASE_URL = '/cesium/';

// Set Cesium Ion access token https://ion.cesium.com/tokens?page=1
Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI5ZDU1ZjY4ZC1iODI4LTRjZjctYmMzZi0wMjZkMTE4M2QyMTgiLCJpZCI6MzQ2MTY1LCJpYXQiOjE3NTkyNzcwNjh9.-PRTIRy4tzRDwGFthrA2V9i7GAXMGorAHDV5G3Sm0dY';

const CesiumGlobe: React.FC = () => {
  const cesiumContainer = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Cesium.Viewer | null>(null);

  useEffect(() => {
    if (!cesiumContainer.current) return;

    // Initialize Cesium viewer
    const viewer = new Cesium.Viewer(cesiumContainer.current, {
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: false,
      geocoder: false,
      homeButton: false,
      infoBox: false,
      sceneModePicker: false,
      selectionIndicator: false,
      timeline: false,
      navigationHelpButton: false,
      navigationInstructionsInitiallyVisible: false,
      scene3DOnly: false,
      shouldAnimate: false,
      shadows: false,
    });

    // Set custom imagery provider - change this to switch map software
    // Uncomment one of the options below to use different map providers:
    
    // 1. OpenStreetMap (Free, no API key required)
    viewer.imageryLayers.removeAll();
    viewer.imageryLayers.addImageryProvider(new Cesium.OpenStreetMapImageryProvider({
      url: 'https://a.tile.openstreetmap.org/'
    }));
    
    // 2. Bing Maps (Requires API key)
    //  viewer.imageryLayers.removeAll();
    //  viewer.imageryLayers.addImageryProvider(new Cesium.BingMapsImageryProvider({
    //    key: 'YOUR_BING_MAPS_API_KEY',
    //    mapStyle: Cesium.BingMapsStyle.AERIAL
    //  }));
    
    // 3. Mapbox (Requires API key)
    // viewer.imageryLayers.removeAll();
    // viewer.imageryLayers.addImageryProvider(new Cesium.MapboxImageryProvider({
    //   mapId: 'mapbox.satellite',
    //   accessToken: 'YOUR_MAPBOX_ACCESS_TOKEN'
    // }));
    
    // 4. ArcGIS World Imagery (Free)
    // viewer.imageryLayers.removeAll();
    // viewer.imageryLayers.addImageryProvider(new Cesium.ArcGisMapServerImageryProvider({
    //   url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer'
    // }));
    
    // 5. CartoDB Positron (Free, light theme)
    // viewer.imageryLayers.removeAll();
    // viewer.imageryLayers.addImageryProvider(new Cesium.UrlTemplateImageryProvider({
    //   url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    //   subdomains: ['a', 'b', 'c', 'd'],
    //   credit: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    // }));
    
    // 6. CartoDB Dark Matter (Free, dark theme)
    // viewer.imageryLayers.removeAll();
    // viewer.imageryLayers.addImageryProvider(new Cesium.UrlTemplateImageryProvider({
    //   url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    //   subdomains: ['a', 'b', 'c', 'd'],
    //   credit: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    // }));

    // Store viewer reference
    viewerRef.current = viewer;
    
    // Make viewer globally accessible for UI buttons
    (window as any).cesiumViewer = viewer;

    // Add some sample entities
    viewer.entities.add({
      name: 'Sample Point',
      position: Cesium.Cartesian3.fromDegrees(-74.0, 40.0, 0),
      point: {
        pixelSize: 10,
        color: Cesium.Color.YELLOW,
        outlineColor: Cesium.Color.BLACK,
        outlineWidth: 2,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
      },
    });

    // Set initial camera position
    viewer.camera.setView({
      destination: Cesium.Cartesian3.fromDegrees(-74.0, 40.0, 1000000),
    });

    // Update UI with camera position
    const updateUI = () => {
      const camera = viewer.camera;
      const position = camera.position;
      const cartographic = Cesium.Cartographic.fromCartesian(position);
      const longitude = Cesium.Math.toDegrees(cartographic.longitude).toFixed(2);
      const latitude = Cesium.Math.toDegrees(cartographic.latitude).toFixed(2);
      const height = cartographic.height.toFixed(0);
      
      const cameraPositionElement = document.getElementById('camera-position');
      if (cameraPositionElement) {
        cameraPositionElement.textContent = `${longitude}°, ${latitude}°, ${height}m`;
      }
      
      const entityCountElement = document.getElementById('entity-count');
      if (entityCountElement) {
        entityCountElement.textContent = viewer.entities.values.length.toString();
      }
    };

    // Update UI on camera move
    viewer.camera.moveEnd.addEventListener(updateUI);
    
    // Initial UI update
    updateUI();

    // Cleanup function
    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={cesiumContainer}
      style={{
        width: '100%',
        height: '100%',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
      }}
    />
  );
};

export default CesiumGlobe;
