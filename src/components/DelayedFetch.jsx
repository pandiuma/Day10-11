import { useEffect } from "react";

function DelayedFetch(){
    useEffect(() => {
        setTimeout(() => {
            console.log("Delayed API Fetch");
        }, 2000);
    }, []);
}

export default DelayedFetch;