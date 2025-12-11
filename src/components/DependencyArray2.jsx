import { useState, useEffect } from "react";

function DependencyArray2() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Count: ${count}`;
    }, [count]);
    return (
        <div>
            <h3>Child Counter Component</h3>
            <p>Current Count: {count}</p>

            <button onClick={() => setCount(count + 1)}>
                Increase Count
            </button>
        </div>
    );
}


export default DependencyArray2;