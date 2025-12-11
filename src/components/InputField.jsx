import { useState, useEffect } from "react";

function InputField() {
  const [text, setText] = useState("");

  useEffect(() => {
    console.log("Typed:", text);
  }, [text]);
   return (
    <div>
      <h2> 3: Input Field</h2>
      <input onChange={(e) => setText(e.target.value)} />
    </div>
  );
}
export default InputField;