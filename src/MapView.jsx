import mapboxgl from "mapbox-gl";
import { useEffect, useRef } from "react";
import { updateTrafficLights } from "./scripts/TrafficLightLayer";
import { updateLanes } from "./scripts/LaneLayer";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export default function MapView() {
    const mapRef = useRef(null);
    const mapContainer = useRef(null);
    const mapLoaded = useRef(false);

    useEffect(() => {
        // 1️⃣ Init map
        mapRef.current = new mapboxgl.Map({
            container: mapContainer.current,
            style: "mapbox://styles/mapbox/streets-v12",
            center: [106.660172, 10.762622], // Lý Thường Kiệt – 3/2
            zoom: 16
        });

        // 2️⃣ Map load xong mới được add source / layer
        mapRef.current.on("load", () => {
            mapLoaded.current = true;

            // ===============================
            // 🚦 AUTO INTERSECTION (OSM)
            // ===============================
            mapRef.current.addSource("intersections", {
                type: "geojson",
                data: "/src/public/intersections.geojson" // file trong public/
            });

            mapRef.current.addLayer({
                id: "intersection-lights",
                type: "circle",
                source: "intersections",
                paint: {
                    "circle-radius": 8,
                    "circle-color": "#ff0000",
                    "circle-stroke-width": 2,
                    "circle-stroke-color": "#000"
                }
            });

            // ===============================
            // (OPTIONAL) Dynamic layers
            // ===============================
            updateTrafficLights(mapRef.current, []);
            updateLanes(mapRef.current, []);
        });

        return () => mapRef.current?.remove();
    }, []);

    return (
        <div
            ref={mapContainer}
            style={{ width: "100%", height: "100%" }}
        />
    );
}
