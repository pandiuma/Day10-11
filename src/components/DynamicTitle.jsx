import { useState , useEffect } from "react";

function DynamicTitle (){
    const[count, setCount] = useState(0);

    useEffect(() => {
         document.title = `Counter: ${count}`;
    } , [count]);
    return(
        <div>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
    );
}

export default DynamicTitle;