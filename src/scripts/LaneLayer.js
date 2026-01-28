export function updateLanes(map, data) {
    const features = [];

    data.forEach(itx => {
        itx.lanes.forEach(lane => {
            features.push({
                type: "Feature",
                geometry: {
                    type: "LineString",
                    coordinates: lane.path.map(([lat, lng]) => [lng, lat])
                },
                properties: {
                    queue: lane.queue
                }
            });
        });
    });

    const geojson = {
        type: "FeatureCollection",
        features
    };

    if (map.getSource("lanes")) {
        map.getSource("lanes").setData(geojson);
        return;
    }

    map.addSource("lanes", {
        type: "geojson",
        data: geojson
    });

    map.addLayer({
        id: "lanes-layer",
        type: "line",
        source: "lanes",
        paint: {
            "line-color": [
                "step",
                ["get", "queue"],
                "#00ff00", 5,
                "#ffa500", 15,
                "#ff0000"
            ],
            "line-width": [
                "interpolate",
                ["linear"],
                ["get", "queue"],
                0, 2,
                20, 10
            ],
            "line-opacity": 0.8
        }
    });
}
