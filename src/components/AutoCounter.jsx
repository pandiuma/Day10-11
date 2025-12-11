import { useEffect, useState } from "react";

function AutoCounter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ textAlign: "center" }}>
            <h2>Auto Counter</h2>
            <h1>{count}</h1>
        </div>
    );
}

export default AutoCounter;