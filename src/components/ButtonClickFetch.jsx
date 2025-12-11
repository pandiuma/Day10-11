import { useState } from "react";

function ButtonClickFetch(){
    const [data, setData] = useState(null);

    const fetchData = () => {
        fetch("https://jsonplaceholder.typicode.com/todos/1")
        .then(res => res.json())
        .then(json => {
            setData(json);
            console.log("Fetched on Click:", json);
        });
    };
    return(
        <div>
            <button onClick={fetchData}>Fetch Data</button>
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        </div>
    );
}

export default ButtonClickFetch;