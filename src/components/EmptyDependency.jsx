import { useEffect } from "react";

function EmptyDependency(){
    useEffect(() => {
        console.log("Runs only once"); 
    }, []);
}

export default EmptyDependency;