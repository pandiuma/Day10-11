import { useState } from "react";

function ToggleUsers() {
    const [users, setUsers] = useState([]);
    const [show, setShow] = useState(false);
    const handleToggle = () => {
        if (show) {
            setShow(false);
            return;
        }
        if (users.length === 0) {
            fetch("https://jsonplaceholder.typicode.com/users")
                .then((res) => res.json())
                .then((data) => setUsers(data))
                .catch((err) => console.error("Error fetching users:", err));
        }

        setShow(true);
    };
    return (
        <div style={{ width: "350px", margin: "50px auto", textAlign: "center" }}>
            <h2>Toggle API Data</h2>

            <button onClick={handleToggle} style={{ padding: "8px 14px" }}>
                {show ? "Hide Users" : "Show Users"}
            </button>

            {show && (
                <ul style={{ marginTop: "20px", textAlign: "left" }}>
                    {users.map((user) => (
                        <li key={user.id}>{user.name}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ToggleUsers;