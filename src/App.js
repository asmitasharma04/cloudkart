import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>🚀 Welcome to CloudKart</h1>
      <p>This React app is deployed on AWS!</p>
      <button onClick={() => alert("Deployment Successful!")}>
        Click Me
      </button>
    </div>
  );
}

export default App;
