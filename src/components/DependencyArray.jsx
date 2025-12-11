import { useState, useEffect } from "react";

function DependencyArray() {
    const [counter, setCounter] = useState(0);
    useEffect(() => {
        console.log( "Counter changed:", counter );
    }, [counter]);
    return (
        <div>
            <button onClick={() => setCounter(counter + 1)}>Increment</button>
        </div>
    );
}

export default DependencyArray;