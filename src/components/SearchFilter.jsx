import { useState, useEffect } from "react";

const users = [
  { id: 1, name: "Uma" },
  { id: 2, name: "Mahes" },
  { id: 3, name: "Deepak" },
];

function SearchFilter() {
  const [input, setInput] = useState("");
  const [filtered, setFiltered] = useState(users);

  useEffect(() => {
    setFiltered(
      users.filter(u =>
          u.name.toLowerCase().includes(input.toLowerCase())
      )
    );
  }, [input]);

  return (
    <>
      <input 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search users..."
      />
      <ul>
        {filtered.map(u => <li key={u.id}>{u.name}</li>)}
      </ul>
    </>
  );
}

export default SearchFilter;