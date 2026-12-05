
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/")
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch((error) => {
        console.error("Error:", error);
        setMessage("Failed to connect with Django!");
      });
  }, []);

  return (
    <div>
      <h1>My React Application</h1>
      <h2>{message}</h2>
    </div>
  );
}

export default App;
