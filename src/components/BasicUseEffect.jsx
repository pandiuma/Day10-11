import { useEffect } from "react";

function BasicUseEffect() {
  useEffect(() => {
    console.log("Component Mounted ");
  }, []);
}
export default BasicUseEffect;