import { useEffect } from "react";

function ApiFetch(){
useEffect(() => {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => console.log(data));
}, []);
}

export default ApiFetch;