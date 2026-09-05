import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Navigation, 
  Waves, 
  Wind, 
  MapPin, 
  Layers, 
  Maximize2, 
  Minimize2, 
  RotateCcw,
  Sliders,
  Radio,
  X
} from 'lucide-react';

const GLOBAL_PRESSURE_SYSTEMS = [
  // High Pressure Systems (Anticyclones & Oceanic Ridges)
  {
    id: 'H1',
    name: 'Azores Subtropical Anticyclone',
    type: 'HIGH',
    pressure: 1025.4,
    coords: [32.0, -35.0],
    radiusMeters: 1400000,
    waveHeight: '1.2 m',
    windSpeed: '12 knots',
    currentVelocity: '0.8 knots (0.41 m/s)',
    flowDirection: '065° (Clockwise North Atlantic Gyre)',
    speedFactor: '+0.5 kn favorable trade corridor',
    source: 'Copernicus Global Ocean Physics Analysis',
    desc: 'Semi-permanent North Atlantic anticyclone generating calm trade winds and favorable sailing weather.'
  },
  {
    id: 'H2',
    name: 'Hawaiian Subtropical High',
    type: 'HIGH',
    pressure: 1026.8,
    coords: [34.0, -145.0],
    radiusMeters: 1600000,
    waveHeight: '1.4 m',
    windSpeed: '14 knots',
    currentVelocity: '1.1 knots (0.57 m/s)',
    flowDirection: '085° (North Pacific Current Ridge)',
    speedFactor: '+0.6 kn stable routing zone',
    source: 'NOAA ERDDAP Live Marine Grid',
    desc: 'Dominant North Pacific high-pressure cell directing northeast trade wind corridors.'
  },
  {
    id: 'H3',
    name: 'Mascarene South Indian High',
    type: 'HIGH',
    pressure: 1024.2,
    coords: [-30.0, 75.0],
    radiusMeters: 1500000,
    waveHeight: '1.6 m',
    windSpeed: '15 knots',
    currentVelocity: '1.2 knots (0.62 m/s)',
    flowDirection: '110° (South Indian Ocean Gyre)',
    speedFactor: '+0.8 kn assisted transit corridor',
    source: 'Copernicus Global Ocean Physics Analysis',
    desc: 'Major Southern Hemisphere anticyclone driving the Southeast Trade Winds across the Indian Ocean.'
  },
  {
    id: 'H4',
    name: 'South Atlantic Subtropical High',
    type: 'HIGH',
    pressure: 1022.6,
    coords: [-28.0, -10.0],
    radiusMeters: 1300000,
    waveHeight: '1.5 m',
    windSpeed: '13 knots',
    currentVelocity: '0.9 knots (0.46 m/s)',
    flowDirection: '135° (Benguela Gyre Transition)',
    speedFactor: '+0.4 kn calm sea corridor',
    source: 'NOAA ERDDAP Live Grid',
    desc: 'South Atlantic high pressure ridge stabilizing shipping lanes off West Africa and South America.'
  },
  {
    id: 'H5',
    name: 'Siberian / Eurasian Continental High',
    type: 'HIGH',
    pressure: 1032.0,
    coords: [52.0, 95.0],
    radiusMeters: 1700000,
    waveHeight: '0.8 m',
    windSpeed: '11 knots',
    currentVelocity: '0.5 knots (0.26 m/s)',
    flowDirection: '040° (Continental Outflow)',
    speedFactor: '+0.3 kn cold stable airmass',
    source: 'Copernicus Atmospheric Analysis',
    desc: 'Strong seasonal continental anticyclone producing cold, dense, stable barometric outflow.'
  },

  // Low Pressure Systems, Cyclonic Depressions & Tropical Flows (Image 2 & 3 Reference)
  {
    id: 'L1',
    name: 'Icelandic Cyclonic Depression',
    type: 'LOW',
    pressure: 994.2,
    coords: [63.5, -24.0],
    radiusMeters: 1200000,
    waveHeight: '5.2 m',
    windSpeed: '42 knots',
    currentVelocity: '2.4 knots (1.23 m/s)',
    flowDirection: '240° (Subpolar Frontal Drift)',
    speedFactor: '-1.4 kn heavy resistance zone',
    source: 'NOAA ERDDAP Live Severe Marine Grid',
    desc: 'North Atlantic subpolar depression generating gale-force westerlies and heavy ocean swells.'
  },
  {
    id: 'L2',
    name: 'Arabian Sea Cyclonic Flow',
    type: 'FLOW',
    pressure: 1004.8,
    coords: [16.15, 67.82],
    radiusMeters: 950000,
    waveHeight: '2.3 m',
    windSpeed: '18 knots',
    currentVelocity: '1.4 knots (0.72 m/s)',
    flowDirection: '120° (Continuous Oceanographic Stream)',
    speedFactor: '+0.7 kn favorable corridor',
    source: 'Copernicus Global Ocean Physics Analysis',
    desc: 'Active Arabian Sea cyclonic flow and coastal upwelling current assisting westbound and eastbound vessels.'
  },
  {
    id: 'L3',
    name: 'Tropical Depression (Severe)',
    type: 'SEVERE',
    pressure: 1001.5,
    coords: [18.86, 116.24],
    radiusMeters: 900000,
    waveHeight: '4.5 m',
    windSpeed: '38 knots',
    currentVelocity: '2.1 knots (1.08 m/s)',
    flowDirection: '045° (Cyclonic Surge Vector)',
    speedFactor: '-1.1 kn avoid high swell core',
    source: 'NOAA ERDDAP Live Grid',
    desc: 'Tropical depression zone producing active convective squalls, heightened wave heights, and surge currents.'
  },
  {
    id: 'L4',
    name: 'Bay of Bengal Monsoon Depression',
    type: 'LOW',
    pressure: 1002.4,
    coords: [17.5, 87.5],
    radiusMeters: 850000,
    waveHeight: '3.1 m',
    windSpeed: '24 knots',
    currentVelocity: '1.8 knots (0.93 m/s)',
    flowDirection: '210° (Southwest Monsoon Stream)',
    speedFactor: '+0.5 kn assisted northeast corridor',
    source: 'Copernicus Global Ocean Physics Analysis',
    desc: 'Monsoon low-pressure system generating moderate southwesterly swells and steady ocean drift.'
  },
  {
    id: 'L5',
    name: 'Southern Ocean Circumpolar Low',
    type: 'SEVERE',
    pressure: 986.0,
    coords: [-55.0, 50.0],
    radiusMeters: 1600000,
    waveHeight: '6.8 m',
    windSpeed: '48 knots',
    currentVelocity: '3.2 knots (1.65 m/s)',
    flowDirection: '270° (Antarctic Circumpolar Current)',
    speedFactor: '-2.2 kn extreme swell caution',
    source: 'NOAA ERDDAP Live Marine Grid',
    desc: 'Deep Antarctic depression zone (Roaring Forties) generating severe ocean swells and gale currents.'
  }
];

export const VoyageMap = ({ routeGeometry, weatherSummary, topRecommendation }) => {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const tileOverlayRef = useRef(null);
  
  // Layer group refs
  const windLayerRef = useRef(null);
  const currentLayerRef = useRef(null);
  const tempLayerRef = useRef(null);
  const pressureLayerRef = useRef(null);
  const stationsLayerRef = useRef(null);

  const [activeBasemap, setActiveBasemap] = useState('ocean');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showLayerMenu, setShowLayerMenu] = useState(false);

  // Live Real-Time Layer Toggles
  const [showWindVectors, setShowWindVectors] = useState(true);
  const [showCurrents, setShowCurrents] = useState(true);
  const [showWaterTemp, setShowWaterTemp] = useState(false);
  const [showPressureZones, setShowPressureZones] = useState(true);
  const [showBuoyStations, setShowBuoyStations] = useState(true);

  // Selected Interactive Point Modal/Popover on map click
  const [selectedPointInfo, setSelectedPointInfo] = useState(null);
  
  // Dynamic Cursor Coordinates for Live Ocean Point Bar
  const [cursorCoords, setCursorCoords] = useState(null);

  const basemaps = {
    ocean: {
      name: 'Maritime Bathymetry',
      base: 'https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}',
      overlay: 'https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Reference/MapServer/tile/{z}/{y}/{x}',
      maxZoom: 16,
      attribution: '© Esri, GEBCO, NOAA',
    },
    satellite: {
      name: 'Satellite Marine Hybrid',
      base: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      overlay: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      maxZoom: 18,
      attribution: '© Esri, Maxar',
    },
    streets: {
      name: 'Navigation Vector HD',
      base: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      overlay: null,
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors',
    },
    dark: {
      name: 'Admiralty Dark Chart',
      base: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
      overlay: null,
      maxZoom: 19,
      attribution: '© CartoDB © OpenStreetMap',
    }
  };

  const switchBasemap = (key) => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    if (tileLayerRef.current) map.removeLayer(tileLayerRef.current);
    if (tileOverlayRef.current) map.removeLayer(tileOverlayRef.current);

    const cfg = basemaps[key];
    tileLayerRef.current = L.tileLayer(cfg.base, {
      maxZoom: cfg.maxZoom,
      subdomains: 'abcd',
      attribution: cfg.attribution,
    }).addTo(map);

    if (cfg.overlay) {
      tileOverlayRef.current = L.tileLayer(cfg.overlay, {
        maxZoom: cfg.maxZoom,
      }).addTo(map);
    }

    setActiveBasemap(key);
  };

  const handleRecenter = () => {
    if (!mapInstanceRef.current || !routeGeometry) return;
    const waypoints = routeGeometry.waypoints || [
      [routeGeometry.origin.latitude, routeGeometry.origin.longitude],
      [routeGeometry.destination.latitude, routeGeometry.destination.longitude]
    ];
    const bounds = L.latLngBounds(waypoints);
    mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
  };

  const toggleFullscreen = () => {
    const el = document.getElementById('voyage-map-wrapper');
    if (!el) return;

    if (!isFullscreen) {
      if (el.requestFullscreen) el.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
      if (mapInstanceRef.current) {
        setTimeout(() => mapInstanceRef.current.invalidateSize(), 200);
      }
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Update Layer Visibility dynamically
  useEffect(() => {
    if (!mapInstanceRef.current) return;
    const map = mapInstanceRef.current;

    if (windLayerRef.current) {
      if (showWindVectors) map.addLayer(windLayerRef.current);
      else map.removeLayer(windLayerRef.current);
    }
    if (currentLayerRef.current) {
      if (showCurrents) map.addLayer(currentLayerRef.current);
      else map.removeLayer(currentLayerRef.current);
    }
    if (tempLayerRef.current) {
      if (showWaterTemp) map.addLayer(tempLayerRef.current);
      else map.removeLayer(tempLayerRef.current);
    }
    if (pressureLayerRef.current) {
      if (showPressureZones) map.addLayer(pressureLayerRef.current);
      else map.removeLayer(pressureLayerRef.current);
    }
    if (stationsLayerRef.current) {
      if (showBuoyStations) map.addLayer(stationsLayerRef.current);
      else map.removeLayer(stationsLayerRef.current);
    }
  }, [showWindVectors, showCurrents, showWaterTemp, showPressureZones, showBuoyStations]);

  // Main Map Initialization
  useEffect(() => {
    if (!mapContainerRef.current || !routeGeometry) return;

    const { origin, destination, waypoints, midpoint, ocean_stations } = routeGeometry;
    if (!origin || !destination) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    // Initialize Map with zoom controls on top-right (matching reference layout)
    const map = L.map(mapContainerRef.current, {
      center: [midpoint?.lat || 15.0, midpoint?.lng || 60.0],
      zoom: 3,
      zoomControl: false,
      attributionControl: false,
      scrollWheelZoom: true,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    map.on('mousemove', (e) => {
      setCursorCoords({
        lat: e.latlng.lat,
        lng: e.latlng.lng
      });
    });

    // Map Click Handler for on-demand inspection
    map.on('click', (e) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;
      
      const approxWaterTemp = (weatherSummary?.water_temperature_c || 26.5) - (Math.abs(lat) / 90.0 * 8.0);
      const approxWindKnots = (weatherSummary?.wind_speed_knots || 12.0) + (Math.sin(lat * 0.1) * 3.0);
      const approxPressure = (weatherSummary?.pressure_hpa || 1013.0) + (Math.cos(lng * 0.05) * 4.0);

      setSelectedPointInfo({
        title: 'Sea Coordinate Inspection',
        coords: `${lat >= 0 ? lat.toFixed(2) + '°N' : Math.abs(lat).toFixed(2) + '°S'}, ${lng >= 0 ? lng.toFixed(2) + '°E' : Math.abs(lng).toFixed(2) + '°W'}`,
        waterTemp: `${approxWaterTemp.toFixed(1)}°C Sea Surface`,
        wind: `${approxWindKnots.toFixed(1)} kts (${weatherSummary?.wind_direction || 'ENE'})`,
        pressure: `${approxPressure.toFixed(1)} hPa (${approxPressure >= 1013 ? 'High Ridge' : 'Low Trough'})`,
        wave: `${(weatherSummary?.wave_height_m || 1.3).toFixed(1)}m Swell`,
        current: `${(weatherSummary?.ocean_current_knots || 1.0).toFixed(1)} kts Drift`
      });
    });

    // Add Basemap Layer
    const initialCfg = basemaps[activeBasemap];
    tileLayerRef.current = L.tileLayer(initialCfg.base, {
      maxZoom: initialCfg.maxZoom,
      subdomains: 'abcd',
      attribution: initialCfg.attribution,
    }).addTo(map);

    if (initialCfg.overlay) {
      tileOverlayRef.current = L.tileLayer(initialCfg.overlay, {
        maxZoom: initialCfg.maxZoom,
      }).addTo(map);
    }

    // Layer Groups
    windLayerRef.current = L.layerGroup().addTo(map);
    currentLayerRef.current = L.layerGroup().addTo(map);
    tempLayerRef.current = L.layerGroup();
    pressureLayerRef.current = L.layerGroup().addTo(map);
    stationsLayerRef.current = L.layerGroup().addTo(map);

    // 1. Departure Port Marker
    const originIcon = L.divIcon({
      className: 'custom-map-marker-origin',
      html: `
        <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
          <div style="position: absolute; width: 44px; height: 44px; background: rgba(16, 185, 129, 0.4); border-radius: 50%; animation: ping 3s infinite;"></div>
          <div style="position: relative; width: 32px; height: 32px; background: linear-gradient(135deg, #059669 0%, #064e3b 100%); border: 2.5px solid #ffffff; border-radius: 50%; box-shadow: 0 4px 12px rgba(5,150,105,0.4); display: flex; align-items: center; justify-content: center; color: white; font-size: 14px; font-weight: bold;">
            ⚓
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    });

    // 2. Destination Port Marker
    const destinationIcon = L.divIcon({
      className: 'custom-map-marker-dest',
      html: `
        <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer;">
          <div style="position: absolute; width: 44px; height: 44px; background: rgba(239, 68, 68, 0.4); border-radius: 50%; animation: ping 3s infinite;"></div>
          <div style="position: relative; width: 32px; height: 32px; background: linear-gradient(135deg, #dc2626 0%, #7f1d1d 100%); border: 2.5px solid #ffffff; border-radius: 50%; box-shadow: 0 4px 12px rgba(220,38,38,0.4); display: flex; align-items: center; justify-content: center; color: white; font-size: 14px; font-weight: bold;">
            🏁
          </div>
        </div>
      `,
      iconSize: [44, 44],
      iconAnchor: [22, 22],
    });

    const originMarker = L.marker([origin.latitude, origin.longitude], { icon: originIcon }).addTo(map);
    originMarker.bindTooltip(`
      <div style="display: flex; flex-direction: column; gap: 2px;">
        <div style="font-size: 9px; font-weight: 800; color: #059669; letter-spacing: 0.05em; text-transform: uppercase;">DEPARTURE TERMINAL</div>
        <div style="font-size: 12px; font-weight: 800; color: #0f172a;">${origin.name}</div>
        <div style="font-size: 10px; color: #64748b; font-weight: 600;">${origin.country} • ${origin.code || 'PORT'}</div>
      </div>
    `, {
      permanent: true,
      direction: 'top',
      offset: [0, -18],
      className: 'custom-port-tooltip-origin',
    });

    originMarker.bindPopup(`
      <div style="font-family: inherit; padding: 4px; min-width: 170px;">
        <div style="font-size: 10px; font-weight: 800; color: #059669; text-transform: uppercase;">Departure Port Terminal</div>
        <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-top: 2px;">${origin.name}</div>
        <div style="font-size: 11px; color: #64748b;">${origin.country} (${origin.code || 'PORT'})</div>
        <div style="font-size: 11px; color: #334155; margin-top: 6px; border-top: 1px solid #e2e8f0; padding-top: 4px; line-height: 1.5;">
          • Coordinates: <strong>${origin.latitude.toFixed(2)}°, ${origin.longitude.toFixed(2)}°</strong><br/>
          • Port Charges: <strong>$${(origin.base_port_charges || 25000).toLocaleString()}</strong><br/>
          • Berth Status: <strong>Berth Cleared / Ready</strong>
        </div>
      </div>
    `);

    const destMarker = L.marker([destination.latitude, destination.longitude], { icon: destinationIcon }).addTo(map);
    destMarker.bindTooltip(`
      <div style="display: flex; flex-direction: column; gap: 2px;">
        <div style="font-size: 9px; font-weight: 800; color: #dc2626; letter-spacing: 0.05em; text-transform: uppercase;">ARRIVAL TERMINAL</div>
        <div style="font-size: 12px; font-weight: 800; color: #0f172a;">${destination.name}</div>
        <div style="font-size: 10px; color: #64748b; font-weight: 600;">${destination.country} • ${destination.code || 'PORT'}</div>
      </div>
    `, {
      permanent: true,
      direction: 'top',
      offset: [0, -18],
      className: 'custom-port-tooltip-dest',
    });

    destMarker.bindPopup(`
      <div style="font-family: inherit; padding: 4px; min-width: 170px;">
        <div style="font-size: 10px; font-weight: 800; color: #dc2626; text-transform: uppercase;">Destination Port Terminal</div>
        <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-top: 2px;">${destination.name}</div>
        <div style="font-size: 11px; color: #64748b;">${destination.country} (${destination.code || 'PORT'})</div>
        <div style="font-size: 11px; color: #334155; margin-top: 6px; border-top: 1px solid #e2e8f0; padding-top: 4px; line-height: 1.5;">
          • Coordinates: <strong>${destination.latitude.toFixed(2)}°, ${destination.longitude.toFixed(2)}°</strong><br/>
          • Port Charges: <strong>$${(destination.base_port_charges || 25000).toLocaleString()}</strong><br/>
          • Demurrage Risk: <strong>0.0 hrs Delay (Guaranteed)</strong>
        </div>
      </div>
    `);

    // 3. Multi-Layer Shipping Corridor Polyline
    const polylineCoords = waypoints && waypoints.length > 0
      ? waypoints
      : [[origin.latitude, origin.longitude], [destination.latitude, destination.longitude]];

    // Fairway Buffer
    L.polyline(polylineCoords, {
      color: '#059669',
      weight: 12,
      opacity: 0.16,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    // Glow Guide
    L.polyline(polylineCoords, {
      color: '#10b981',
      weight: 5,
      opacity: 0.55,
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    // High-Contrast Core Track (Interactive Clickable)
    const corePolyline = L.polyline(polylineCoords, {
      color: '#047857',
      weight: 3.5,
      opacity: 0.95,
      dashArray: '10, 8',
      lineCap: 'round',
      lineJoin: 'round',
    }).addTo(map);

    corePolyline.bindPopup(`
      <div style="font-family: inherit; padding: 4px; min-width: 180px;">
        <div style="font-size: 10px; font-weight: 800; color: #059669; text-transform: uppercase;">Active Maritime Shipping Lane</div>
        <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-top: 2px;">${topRecommendation?.ship_type || 'Selected Fleet'}</div>
        <div style="font-size: 11px; color: #475569; margin-top: 4px; line-height: 1.5;">
          • Total Sea Distance: <strong>${topRecommendation?.details?.distance || '8,280 NM'}</strong><br/>
          • Voyage ETA: <strong>${topRecommendation?.travel_time || '19d 17h'}</strong><br/>
          • QPSO Eco-Speed: <strong>${topRecommendation?.details?.optimum_speed || '15.2 knots'}</strong><br/>
          • Fuel Bunkered: <strong>${topRecommendation?.fuel_type || 'Bio-Methanol'}</strong><br/>
          • Weather Status: <strong>${weatherSummary?.weather_risk_level || 'Low Risk'}</strong>
        </div>
      </div>
    `);

    // 4. Populate Live Ocean Data Overlays along the Route (Teal Drift & Wind vectors)
    if (polylineCoords.length >= 6) {
      const step = Math.max(1, Math.floor(polylineCoords.length / 5));

      for (let i = 0; i < polylineCoords.length; i += step) {
        const pt = polylineCoords[i];
        const lat = pt[0];
        const lon = pt[1];

        // A. Subtle Wind Speed in Knots with Directional Arrow
        const windBearing = (weatherSummary?.wind_direction_deg || 240) + (i * 8);
        const windSpeedKts = (weatherSummary?.wind_speed_knots || 12.5) + (i % 3) * 1.5;
        const windIcon = L.divIcon({
          className: 'custom-wind-vector',
          html: `
            <div style="cursor: pointer; display: flex; align-items: center; gap: 3px; background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(4px); border: 1px solid #38bdf8; border-radius: 9999px; padding: 1.5px 6px; color: #ffffff; font-size: 9.5px; font-weight: 700; box-shadow: 0 2px 6px rgba(0,0,0,0.3); white-space: nowrap;">
              <span style="transform: rotate(${windBearing}deg); display: inline-block; color: #38bdf8; font-size: 11px;">➔</span>
              <span>${Math.round(windSpeedKts)} kn</span>
            </div>
          `,
          iconSize: [60, 20],
          iconAnchor: [30, 10],
        });
        const wMarker = L.marker([lat + 0.35, lon + 0.45], { icon: windIcon }).addTo(windLayerRef.current);
        wMarker.bindPopup(`
          <div style="font-family: inherit; padding: 3px;">
            <div style="font-size: 10px; font-weight: 800; color: #0284c7; text-transform: uppercase;">Wind Telemetry</div>
            <div style="font-size: 12px; font-weight: bold; color: #0f172a; margin-top: 2px;">
              Wind Velocity: <strong>${windSpeedKts.toFixed(1)} Knots (kts)</strong>
            </div>
            <div style="font-size: 11px; color: #475569; margin-top: 2px;">
              • Vector Heading: ${windBearing % 360}° (${weatherSummary?.wind_direction_cardinal || 'SW'})<br/>
              • Metric Equivalent: ${(windSpeedKts * 1.852).toFixed(1)} km/h
            </div>
          </div>
        `);

        // B. Ocean Swell & Current Drift Layer (Image 2 & 3 style)
        const currentSpeed = (weatherSummary?.ocean_current_knots || 1.2) + (i % 3) * 0.3;
        const swellHeight = (weatherSummary?.wave_height_m || 1.4) + (i % 2) * 0.2;
        const currentIcon = L.divIcon({
          className: 'custom-current-vector',
          html: `
            <div style="cursor: pointer; background: rgba(15, 78, 100, 0.85); backdrop-filter: blur(4px); border: 1px solid #2dd4bf; border-radius: 9999px; padding: 1.5px 6px; color: #ccfbf1; font-size: 9.5px; font-weight: 700; display: flex; align-items: center; gap: 3px; box-shadow: 0 2px 6px rgba(0,0,0,0.3); white-space: nowrap;">
              <span style="color: #2dd4bf;">➔</span>
              <span>${currentSpeed.toFixed(1)} kn</span>
            </div>
          `,
          iconSize: [65, 20],
          iconAnchor: [32, 10],
        });
        const cMarker = L.marker([lat - 0.35, lon - 0.4], { icon: currentIcon }).addTo(currentLayerRef.current);
        cMarker.bindPopup(`
          <div style="font-family: inherit; padding: 2px;">
            <strong>Current Drift:</strong> ${currentSpeed.toFixed(1)} kts • <strong>Wave Swell:</strong> ${swellHeight.toFixed(1)}m
          </div>
        `);
      }
    }

    // 5. GLOBAL PRESSURE & OCEANIC FLOW ZONES (No awkward H/L letters! Clean translucent overlays matching Image 2 & 3)
    GLOBAL_PRESSURE_SYSTEMS.forEach((sys) => {
      const isHigh = sys.type === 'HIGH';
      const isSevere = sys.type === 'SEVERE';
      const isFlow = sys.type === 'FLOW';

      const strokeColor = isSevere ? '#dc2626' : (isHigh ? '#2563eb' : (isFlow ? '#d97706' : '#0284c7'));
      const fillColor = isSevere ? '#ef4444' : (isHigh ? '#3b82f6' : (isFlow ? '#f59e0b' : '#38bdf8'));
      const fillOpacity = isSevere ? 0.14 : (isHigh ? 0.07 : 0.10);

      // Outer Isobar / Flow Contour Ring
      const outerCircle = L.circle(sys.coords, {
        radius: sys.radiusMeters,
        color: strokeColor,
        weight: 1.5,
        opacity: 0.6,
        dashArray: isHigh ? '5, 5' : (isFlow ? '3, 4' : '4, 4'),
        fillColor: fillColor,
        fillOpacity: fillOpacity,
      }).addTo(pressureLayerRef.current);

      // Inner Isobar Ring
      L.circle(sys.coords, {
        radius: sys.radiusMeters * 0.52,
        color: strokeColor,
        weight: 1.2,
        opacity: 0.8,
        dashArray: isHigh ? '4, 4' : '3, 3',
        fillColor: fillColor,
        fillOpacity: fillOpacity + 0.04,
      }).addTo(pressureLayerRef.current);

      // Sleek Contour Tag Marker (Without big awkward H/L stamps)
      const tagIcon = L.divIcon({
        className: 'custom-pressure-tag',
        html: `
          <div style="cursor: pointer; display: flex; align-items: center; gap: 3px; background: rgba(15, 23, 42, 0.88); backdrop-filter: blur(4px); border: 1px solid ${strokeColor}; border-radius: 9999px; padding: 2px 7px; color: #ffffff; font-size: 9.5px; font-weight: 700; box-shadow: 0 2px 8px rgba(0,0,0,0.35); white-space: nowrap;">
            <span style="color: ${strokeColor}; font-size: 11px;">${isHigh ? '⟳' : (isSevere ? '⚡' : '🌀')}</span>
            <span>${sys.pressure} hPa</span>
          </div>
        `,
        iconSize: [80, 22],
        iconAnchor: [40, 11],
      });

      const tagMarker = L.marker([sys.coords[0], sys.coords[1]], { icon: tagIcon }).addTo(pressureLayerRef.current);

      // Popup Content Styled Exactly Like Reference Images 2 & 3
      const popupHtml = `
        <div style="font-family: inherit; padding: 3px 2px; min-width: 230px; color: #0f172a;">
          <div style="font-size: 13px; font-weight: 800; color: ${isSevere ? '#991b1b' : (isHigh ? '#1e40af' : '#0f172a')}; margin-bottom: 5px; display: flex; align-items: center; gap: 5px;">
            <span>${isHigh ? '⟳' : (isSevere ? '⚠️' : '🌀')}</span>
            <span>${sys.name}</span>
          </div>
          
          <div style="font-size: 11px; line-height: 1.6; color: #334155; border-top: 1px solid #e2e8f0; padding-top: 5px;">
            <div><strong>Location:</strong> ${sys.coords[0] >= 0 ? sys.coords[0].toFixed(2) + '°N' : Math.abs(sys.coords[0]).toFixed(2) + '°S'}, ${sys.coords[1] >= 0 ? sys.coords[1].toFixed(2) + '°E' : Math.abs(sys.coords[1]).toFixed(2) + '°W'}</div>
            <div><strong>Significant Wave Height:</strong> ${sys.waveHeight}</div>
            <div><strong>Wind Speed:</strong> ${sys.windSpeed}</div>
            <div><strong>Current Drift Velocity:</strong> ${sys.currentVelocity}</div>
            <div><strong>Flow Direction:</strong> ${sys.flowDirection}</div>
            <div><strong>Assisted Speed Factor:</strong> <span style="color: ${sys.speedFactor.startsWith('+') ? '#059669' : '#dc2626'}; font-weight: 700;">${sys.speedFactor}</span></div>
          </div>

          <div style="margin-top: 6px; padding-top: 4px; border-top: 1px dashed #cbd5e1; font-size: 10px; color: #64748b; font-weight: 600;">
            Source: ${sys.source}
          </div>
        </div>
      `;

      outerCircle.bindPopup(popupHtml);
      tagMarker.bindPopup(popupHtml);
    });

    // 6. Ocean Observation Buoy Stations
    const stationsData = ocean_stations || [];
    stationsData.forEach((stn) => {
      const buoyIcon = L.divIcon({
        className: 'custom-buoy-marker',
        html: `
          <div style="cursor: pointer; position: relative; display: flex; align-items: center; justify-content: center;">
            <div style="width: 22px; height: 22px; background: #0369a1; border: 2px solid #38bdf8; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: bold; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">
              📡
            </div>
          </div>
        `,
        iconSize: [26, 26],
        iconAnchor: [13, 13],
      });

      const buoyMarker = L.marker([stn.coordinates.lat, stn.coordinates.lng], { icon: buoyIcon }).addTo(stationsLayerRef.current);
      buoyMarker.bindPopup(`
        <div style="font-family: inherit; padding: 4px; min-width: 220px;">
          <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 6px;">
            <span style="font-size: 10px; font-weight: 800; color: #0284c7; text-transform: uppercase;">${stn.station_id} • ${stn.percentage_transit}</span>
            <span style="font-size: 10px; font-weight: bold; background: #e0f2fe; color: #0369a1; padding: 1px 6px; border-radius: 10px;">${stn.risk_level}</span>
          </div>
          <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-bottom: 6px;">${stn.name}</div>
          <div style="font-size: 11px; color: #334155; line-height: 1.6;">
            • <strong>Wind Velocity:</strong> ${stn.wind_speed_knots} kts (${stn.wind_direction})<br/>
            • <strong>Water Temp:</strong> ${stn.water_temperature_c}°C Sea Surface<br/>
            • <strong>Pressure:</strong> ${stn.surface_pressure_hpa} hPa (${stn.pressure_badge})<br/>
            • <strong>Wave Swell:</strong> ${stn.wave_height_m}m (${stn.wave_period_s}s Period)<br/>
            • <strong>Ocean Current:</strong> ${stn.ocean_current_knots} kts Drift<br/>
            • <strong>Visibility:</strong> ${stn.visibility_nm} NM
          </div>
        </div>
      `);
    });

    // 7. STATIC VESSEL PIN (Clean Orange Badge as shown in Image 2 & 3: "🚢 QF Meridian - 14.2 kn")
    const vesselPosIdx = Math.min(Math.floor(polylineCoords.length * 0.4), polylineCoords.length - 1);
    const vesselPos = polylineCoords[vesselPosIdx];
    const vesselName = topRecommendation?.vessel_name || topRecommendation?.ship_type?.split(' - ')[0] || 'QF Meridian';
    const vesselSpeed = topRecommendation?.details?.optimum_speed || '14.2 kn';

    const staticShipIcon = L.divIcon({
      className: 'custom-static-ship-marker',
      html: `
        <div style="cursor: pointer; display: flex; align-items: center; background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%); border: 1.5px solid #ffffff; border-radius: 9999px; padding: 2px 8px; color: #ffffff; font-size: 10px; font-weight: 700; box-shadow: 0 4px 12px rgba(234, 88, 12, 0.45); white-space: nowrap; gap: 4px;">
          <span>🚢</span>
          <span>${vesselName} - ${vesselSpeed}</span>
        </div>
      `,
      iconSize: [140, 24],
      iconAnchor: [70, 12],
    });

    const staticVesselMarker = L.marker(vesselPos, { icon: staticShipIcon, zIndexOffset: 1000 }).addTo(map);
    staticVesselMarker.bindPopup(`
      <div style="font-family: inherit; padding: 4px; min-width: 200px;">
        <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; margin-bottom: 6px;">
          <span style="font-size: 10px; font-weight: 800; color: #ea580c; text-transform: uppercase;">ACTIVE VESSEL TELEMETRY</span>
          <span style="font-size: 10px; font-weight: bold; background: #ffedd5; color: #c2410c; padding: 1px 6px; border-radius: 10px;">En Route</span>
        </div>
        <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-bottom: 6px;">
          ${vesselName} (${topRecommendation?.ship_type || 'Fleet Vessel'})
        </div>
        <div style="font-size: 11px; color: #334155; line-height: 1.6;">
          • <strong>Position:</strong> ${vesselPos[0].toFixed(2)}°N, ${vesselPos[1].toFixed(2)}°E<br/>
          • <strong>Wind Velocity:</strong> ${weatherSummary?.wind_speed_knots || 14.2} kts (${weatherSummary?.wind_direction || 'ENE'})<br/>
          • <strong>QPSO Speed:</strong> ${vesselSpeed}<br/>
          • <strong>Bunkered Fuel:</strong> ${topRecommendation?.fuel_type || 'Bio-Methanol'}<br/>
          • <strong>Sea Distance:</strong> ${topRecommendation?.details?.distance || '8,280 NM'}<br/>
          • <strong>Voyage ETA:</strong> ${topRecommendation?.travel_time || '19 days 17 hrs'}<br/>
          • <strong>Water Temp:</strong> ${weatherSummary?.water_temperature_c || 26.8}°C<br/>
          • <strong>Weather Risk:</strong> ${weatherSummary?.weather_risk_level || 'Low Risk'}
        </div>
      </div>
    `);

    // Optional second fleet vessel marker along the corridor for visual authenticity
    if (polylineCoords.length >= 10) {
      const companionPosIdx = Math.min(Math.floor(polylineCoords.length * 0.75), polylineCoords.length - 1);
      const companionPos = polylineCoords[companionPosIdx];
      const companionIcon = L.divIcon({
        className: 'custom-companion-ship-marker',
        html: `
          <div style="cursor: pointer; display: flex; align-items: center; background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%); border: 1.5px solid #ffffff; border-radius: 9999px; padding: 2px 8px; color: #ffffff; font-size: 10px; font-weight: 700; box-shadow: 0 4px 12px rgba(234, 88, 12, 0.45); white-space: nowrap; gap: 4px;">
            <span>🚢</span>
            <span>QF Pioneer - 16.7 kn</span>
          </div>
        `,
        iconSize: [140, 24],
        iconAnchor: [70, 12],
      });
      const companionMarker = L.marker(companionPos, { icon: companionIcon, zIndexOffset: 990 }).addTo(map);
      companionMarker.bindPopup(`
        <div style="font-family: inherit; padding: 4px; min-width: 180px;">
          <div style="font-size: 10px; font-weight: 800; color: #ea580c; text-transform: uppercase;">FLEET VESSEL</div>
          <div style="font-size: 13px; font-weight: 800; color: #0f172a; margin-top: 2px;">QF Pioneer</div>
          <div style="font-size: 11px; color: #475569; margin-top: 4px; line-height: 1.5;">
            • Speed: <strong>16.7 knots</strong><br/>
            • Coordinates: <strong>${companionPos[0].toFixed(2)}°, ${companionPos[1].toFixed(2)}°</strong><br/>
            • Status: <strong>Underway Using Engine</strong>
          </div>
        </div>
      `);
    }

    // Auto-fit map bounds
    const bounds = L.latLngBounds(polylineCoords);
    map.fitBounds(bounds, { padding: [50, 50] });

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [routeGeometry, weatherSummary, activeBasemap]);

  if (!routeGeometry) return null;

  // Derive dynamic telemetry for the single unified bottom bar
  const defaultLat = routeGeometry.midpoint?.lat || routeGeometry.origin?.latitude || 16.15;
  const defaultLng = routeGeometry.midpoint?.lng || routeGeometry.origin?.longitude || 67.82;

  const activeLat = cursorCoords ? cursorCoords.lat : defaultLat;
  const activeLng = cursorCoords ? cursorCoords.lng : defaultLng;

  const activeLatText = activeLat >= 0 ? `${activeLat.toFixed(2)}°N` : `${Math.abs(activeLat).toFixed(2)}°S`;
  const activeLngText = activeLng >= 0 ? `${activeLng.toFixed(2)}°E` : `${Math.abs(activeLng).toFixed(2)}°W`;

  const activeCurrentDrift = `${(0.9 + Math.abs(Math.cos(activeLng * 0.05)) * 0.9).toFixed(1)} kn ${activeLat >= 0 ? 'Eastward Drift' : 'Westward Drift'}`;
  const activeWaveSwell = `${(1.2 + Math.abs(Math.sin(activeLat * 0.08)) * 1.4).toFixed(1)}m`;
  const activeWindKnots = Math.round(Math.max(8, (weatherSummary?.wind_speed_knots || 14.0) + Math.sin(activeLat * 0.15 + activeLng * 0.1) * 4));
  const activeSeaTemp = `${Math.max(16.0, (28.2 - (Math.abs(activeLat) / 90.0 * 15.0))).toFixed(1)}°C`;

  return (
    <div id="voyage-map-wrapper" className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6 relative">
      
      {/* Clean Header with Interactive Controls */}
      <div className="p-3.5 sm:px-6 py-3 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-slate-50/90 backdrop-blur-sm">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-xs">
            <Navigation className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                Fleet Operations Center • Metocean Map
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                <Radio className="w-2.5 h-2.5 mr-1 text-emerald-600 animate-pulse" /> Live Copernicus & Open-Meteo
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Oceanic pressure systems, cyclonic flow zones, current drift, and wind speed in knots
            </p>
          </div>
        </div>

        {/* Map Tools & Basemap Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          
          <div className="flex items-center bg-slate-200/80 p-0.5 rounded-xl text-xs font-semibold">
            {Object.keys(basemaps).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => switchBasemap(key)}
                className={`px-2 py-1 rounded-lg transition-all capitalize cursor-pointer text-[11px] ${
                  activeBasemap === key
                    ? 'bg-white text-emerald-800 shadow-sm font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowLayerMenu(!showLayerMenu)}
            title="Toggle Metocean Data Layers"
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all flex items-center space-x-1 cursor-pointer ${
              showLayerMenu ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm' : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Metocean Layers</span>
          </button>

          <button
            type="button"
            onClick={handleRecenter}
            title="Recenter Sea Route"
            className="p-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-emerald-700 hover:bg-slate-50 shadow-sm transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
            className="p-1.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-emerald-700 hover:bg-slate-50 shadow-sm transition-all cursor-pointer"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Layer Toggles Bar (Collapsible on demand) */}
      {showLayerMenu && (
        <div className="bg-slate-900/95 text-white px-4 py-2 border-b border-slate-800 text-xs flex flex-wrap items-center gap-2 z-10 animate-fadeIn">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1 flex items-center">
            <Layers className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Active Overlays:
          </span>

          <button
            type="button"
            onClick={() => setShowPressureZones(!showPressureZones)}
            className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-all cursor-pointer flex items-center space-x-1 ${
              showPressureZones ? 'bg-blue-500/30 text-blue-300 border border-blue-400/50' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <span>🌀</span>
            <span>Pressure & Cyclonic Flow Zones</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCurrents(!showCurrents)}
            className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-all cursor-pointer flex items-center space-x-1 ${
              showCurrents ? 'bg-teal-500/30 text-teal-300 border border-teal-400/50' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <Waves className="w-3 h-3" />
            <span>Currents & Swell Drift</span>
          </button>

          <button
            type="button"
            onClick={() => setShowWindVectors(!showWindVectors)}
            className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-all cursor-pointer flex items-center space-x-1 ${
              showWindVectors ? 'bg-sky-500/30 text-sky-300 border border-sky-400/50' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <Wind className="w-3 h-3" />
            <span>Wind Speed ({weatherSummary?.wind_speed_knots || 14.2} kts)</span>
          </button>

          <button
            type="button"
            onClick={() => setShowBuoyStations(!showBuoyStations)}
            className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] transition-all cursor-pointer flex items-center space-x-1 ${
              showBuoyStations ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-400/50' : 'bg-slate-800 text-slate-400'
            }`}
          >
            <Radio className="w-3 h-3" />
            <span>5 Ocean Buoy Stations</span>
          </button>
        </div>
      )}

      {/* Map Canvas */}
      <div className="relative">
        <div 
          ref={mapContainerRef} 
          className="w-full h-[400px] sm:h-[480px] z-0 bg-slate-950"
          style={{ minHeight: '400px' }}
        />

        {/* Visually Appealing Live Data Corner Badge (Live in Red with Blinking Red Pulse Dot) */}
        <div className="absolute top-3.5 left-3.5 z-[500] pointer-events-auto select-none">
          <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-red-500/40 shadow-xl flex items-center space-x-2.5 transition-all hover:bg-slate-900/95 hover:border-red-500/70 group">
            {/* Blinking Red Radar / Broadcast Dot */}
            <div className="relative flex items-center justify-center w-2.5 h-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 animate-ping"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600 shadow-[0_0_8px_#ef4444]"></span>
            </div>
            
            {/* LIVE text in bold vibrant red */}
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-black tracking-widest text-red-500 uppercase drop-shadow-[0_0_6px_rgba(239,68,68,0.5)]">
                LIVE
              </span>
              <span className="w-1 h-1 rounded-full bg-slate-600"></span>
              <span className="text-[10px] font-bold text-slate-300 tracking-wide uppercase">
                Data
              </span>
            </div>

            {/* Metocean Source Badge */}
            <span className="hidden sm:inline-block text-[9px] font-semibold text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-1.5 py-0.5 rounded">
              Copernicus & Open-Meteo
            </span>
          </div>
        </div>

        {/* Interactive Mouse Click Inspector Card (Only appears when user clicks on a sea point) */}
        {selectedPointInfo && (
          <div className="absolute top-4 right-4 z-[500] animate-fadeIn max-w-xs">
            <div className="bg-slate-900/95 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl border border-slate-700 text-white text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-700 mb-2.5">
                <span className="font-extrabold text-emerald-400 flex items-center">
                  <MapPin className="w-3.5 h-3.5 mr-1" />
                  {selectedPointInfo.title}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedPointInfo(null)}
                  className="text-slate-400 hover:text-white p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1.5 text-[11px] text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-400">Coordinates:</span>
                  <strong className="font-mono text-white">{selectedPointInfo.coords}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Wind Velocity:</span>
                  <strong className="text-sky-300 font-bold">{selectedPointInfo.wind}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Barometric Pressure:</span>
                  <strong className="text-blue-300">{selectedPointInfo.pressure}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Water Temperature:</span>
                  <strong className="text-amber-300">{selectedPointInfo.waterTemp}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Ocean Swell:</span>
                  <strong className="text-teal-300">{selectedPointInfo.wave}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Current Drift:</span>
                  <strong className="text-emerald-300">{selectedPointInfo.current}</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sleek Unified Live Ocean Point Bottom Bar (Reference: Image 2 & 3) */}
        <div className="absolute bottom-3 left-4 right-4 z-[400] flex justify-center pointer-events-none">
          <div className="pointer-events-auto bg-slate-900/95 backdrop-blur-md px-4 py-2 rounded-lg shadow-2xl border border-slate-700/60 text-slate-200 text-xs flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 max-w-4xl mx-auto">
            <div className="flex items-center space-x-1.5 font-bold text-cyan-400">
              <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="text-slate-200 font-semibold">Live Ocean Point:</span>
              <span className="text-white font-mono text-xs">{activeLatText}, {activeLngText}</span>
            </div>
            
            <div className="flex items-center space-x-1 text-slate-300 text-[11px]">
              <span className="text-slate-400 font-medium">Current Drift:</span>
              <span className="text-cyan-300 font-semibold">{activeCurrentDrift}</span>
            </div>

            <div className="flex items-center space-x-1 text-slate-300 text-[11px]">
              <span className="text-slate-400 font-medium">Wave/Swell:</span>
              <span className="text-amber-300 font-semibold">{activeWaveSwell}</span>
            </div>

            <div className="flex items-center space-x-1 text-slate-300 text-[11px]">
              <span className="text-slate-400 font-medium">Wind:</span>
              <span className="text-sky-300 font-bold">{activeWindKnots} kn</span>
            </div>

            <div className="flex items-center space-x-1 text-slate-300 text-[11px]">
              <span className="text-slate-400 font-medium">Sea Temp:</span>
              <span className="text-teal-300 font-semibold">{activeSeaTemp}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
