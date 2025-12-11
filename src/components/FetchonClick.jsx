import { useState } from "react";

function FetchOnClick() {
  const [users, setUsers] = useState([]);

  const handleFetch = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  };
 return (
    <>
      <button onClick={handleFetch}>Fetch Users</button>
      <ul>
        {users.map(u => <li key={u.id}>{u.name}</li>)}
      </ul>
    </>
  );
}

export default FetchOnClick;