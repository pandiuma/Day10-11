import { useState, useEffect } from "react";

function Timer2() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCount(c => c + 1), 1000);

    return () => {
      clearInterval(timer);
      console.log("Timer stopped.");
    };
  }, []);
    return <h2>9.Timer: {count}</h2>;
}

export default Timer2;