import { useEffect , useState } from "react";

function InputLogging(){
    const [text, setText] = useState("");

    useEffect(() => {
        console.log("Input changed:", text);
    }, [text]);
    return(
        <div>
            <input onChange={(e) => setText(e.target.value)}></input>
        </div>
    );
}

export default InputLogging;