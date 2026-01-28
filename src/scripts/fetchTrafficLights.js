import fetch from "node-fetch";
import fs from "fs";

const lat = 10.762622;
const lng = 106.660172;

const query = `
[out:json];
node["highway"="traffic_signals"](around:500,${lat},${lng});
out;
`;

const url = "https://overpass-api.de/api/interpreter";

async function fetchTrafficLights() {
    const res = await fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "text/plain"
        },
        body: query
    });

    // 🔍 DEBUG nếu cần
    const text = await res.text();

    if (!res.ok) {
        console.error("Overpass error:");
        console.error(text);
        return;
    }

    // ✅ parse JSON ĐÚNG
    const data = JSON.parse(text);

    const geojson = {
        type: "FeatureCollection",
        features: data.elements.map(el => ({
            type: "Feature",
            geometry: {
                type: "Point",
                coordinates: [el.lon, el.lat]
            },
            properties: {
                id: el.id,
                tags: el.tags || {}
            }
        }))
    };

    fs.writeFileSync(
        "src/public/intersections.geojson",
        JSON.stringify(geojson, null, 2)
    );

    console.log(
        `✅ Saved ${geojson.features.length} traffic lights to public/intersections.geojson`
    );
}

fetchTrafficLights();
