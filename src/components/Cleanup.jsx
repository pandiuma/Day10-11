import { useEffect } from "react";

function Cleanup(){
    useEffect(() => {
        console.log("Component Mounted");

        return() => {
            console.log("Component Unmounted");
        };
    } ,[]);
}

export default Cleanup;