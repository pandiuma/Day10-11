import { useState } from "react";

function ToggleText() {
  const [show, setShow] = useState(true);

  return (
    <>
      <button onClick={() => setShow(!show)}>
        Toggle
      </button>

      {show && <p>This is a toggled paragraph!</p>}
    </>
  );
}

export default ToggleText;