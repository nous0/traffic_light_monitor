export function updateTrafficLights(map, data) {
    const features = data.map(itx => ({
        type: "Feature",
        geometry: {
            type: "Point",
            coordinates: [itx.lng, itx.lat]
        },
        properties: {
            phase: itx.phase
        }
    }));

    const geojson = {
        type: "FeatureCollection",
        features
    };

    if (map.getSource("traffic-lights")) {
        map.getSource("traffic-lights").setData(geojson);
        return;
    }

    map.addSource("traffic-lights", {
        type: "geojson",
        data: geojson
    });

    map.addLayer({
        id: "traffic-lights-layer",
        type: "circle",
        source: "traffic-lights",
        paint: {
            "circle-radius": 8,
            "circle-color": [
                "match",
                ["get", "phase"],
                "NS_GREEN", "#00ff00",
                "EW_GREEN", "#ff0000",
                "#aaaaaa"
            ]
        }
    });
}
