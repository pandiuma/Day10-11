import { useState, useEffect } from "react";

function MultipleUseEffect() {
    const [name, setName] = useState("Uma");
    const [age, setAge] = useState(29);
    useEffect(() => {
        console.log("Name Changed:", name);
    }, [name]);
    useEffect(() => {
        console.log("Age Changed:", age);
    }, [age]);

    return (
        <div>
            <button onClick={() => setName("Mahes")}>Change Name</button>
            <button onClick={() => setAge(28)}>Change Age</button>
        </div>
    );
}

export default MultipleUseEffect;