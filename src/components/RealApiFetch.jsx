import { useEffect, useState } from "react";

function RealApiFetch(){
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json())
        .then(data => {
            setUsers(data);
            console.log("Fetched Users:", data);
        });
    }, []);
    return(
        <div>
            <p>Check console for fetched data</p>
        </div>
    );
}

export default RealApiFetch;