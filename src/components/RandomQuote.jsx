import { useEffect, useState } from "react";

function RandomQuote() {
    const [quote, setQuote] = useState("");
    const [author, setAuthor] = useState("");
    const fetchQuote = () => {
        fetch("https://api.quotable.io/random")
            .then((res) => res.json())
            .then((data) => {
                setQuote(data.content);
                setAuthor(data.author);
            })
            .catch((err) => console.error("Error fetching quote:", err));
    };
    useEffect(() => {
        fetchQuote();
        const interval = setInterval(() => {
            fetchQuote();
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div
            style={{
                width: "400px",
                margin: "50px auto",
                padding: "20px",
                borderRadius: "8px",
                background: "#f0f0f0",
                textAlign: "center",
            }}
        >
            <h2>Random Quote Generator</h2>
            <p style={{ fontSize: "18px", fontStyle: "italic" }}>"{quote}"</p>
            <p style={{ marginTop: "10px", fontWeight: "bold" }}>— {author}</p>
        </div>
    );
}
export default RandomQuote;