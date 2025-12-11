import { useEffect } from "react";
function FakeApi(){
    useEffect(() => {
        console.log("Fetching Data..");
    } , []);
}

export default FakeApi;