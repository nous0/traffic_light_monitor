import { useEffect, useState } from "react";

export function useTrafficSocket() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const ws = new WebSocket("ws://localhost:8000/ws/traffic");

        ws.onmessage = (event) => {
            setData(JSON.parse(event.data));
        };

        return () => ws.close();
    }, []);

    return data;
}
