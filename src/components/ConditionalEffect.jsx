import { useState, useEffect } from "react";

function ConditionalEffect(){
    const [count, setCount] = useState(0);

    useEffect(() => {
        if(count % 2 === 0){
            console.log("Counter is Even");
        }
    } ,[count]);

    return (
        <div>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}

export default ConditionalEffect;