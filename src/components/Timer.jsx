import { useEffect, useState } from "react";

function Timer() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Timer Mounted");

        const interval = setInterval(() => {
            setCount((prev) => prev + 1);
        }, 1000);
        return () => {
            console.log("Timer Unmounted");
            clearInterval(interval);
        };
    }, []);

    return (
        <div style={{ padding: "10px", border: "1px solid #aaa" }}>
            <h2>Timer: {count}s</h2>
        </div>
    );
}

export default Timer;