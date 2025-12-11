import { useState, useEffect } from "react";

function ButtonFetch() {
    const [shouldFetch, setShouldFetch] = useState(false);
    const [data, setData] = useState([]);

    useEffect(() => {
        if (!shouldFetch) return;

        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => setData(data));
    }, [shouldFetch]);
    return (
        <>
            <button onClick={() => setShouldFetch(true)}>
                Fetch Users
            </button>

            <ul>
                {data.map(u => <li key={u.id}>{u.name}</li>)}
            </ul>
        </>
    );
}
export default ButtonFetch;