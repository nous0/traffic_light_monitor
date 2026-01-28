import { useEffect, useState } from "react";

export function useTrafficMock() {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch("/mockTraffic.json")
            .then(res => res.json())
            .then(setData);
    }, []);

    return data;
}
