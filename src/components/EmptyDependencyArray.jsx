import { useEffect } from "react";

function EmptyDependencyArray(){
useEffect(() => {
  console.log("Component Mounted");
}, []);
}

export default EmptyDependencyArray;