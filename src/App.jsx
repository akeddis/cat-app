import { useState } from "react";
import cats from "./cats";
import captions from "./captions";

function App() {
const [currentIndex, setCurrentIndex] =
  useState(0);

function chooseRandomCat() {

  const randomIndex =
    Math.floor(Math.random() * cats.length);

  setCurrentIndex(randomIndex);
}

  return (
    <div
    style={{
      textAlign: "center",
      padding: "30px",
      minHeight: "100vh",
      backgroundColor: "#fff8ef",
      fontFamily: "Arial"
    }}
  >

      <h1>🐱 Cat Wisdom</h1>

     <img
  src={cats[currentIndex]}
  alt="Cat"
  style={{
    width: "400px",
    maxWidth: "90%",
    borderRadius: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
  }}
/>
    <h2
      style={{
        marginTop: "20px",
        color: "#444"
      }}
    >
  
    </h2>
      <h2>{captions[currentIndex]}</h2>

      <br />
      <br />

      <button
  onClick={chooseRandomCat}
  style={{
    padding: "12px 20px",
    fontSize: "18px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#ff914d",
    color: "white",
    cursor: "pointer"
  }}
>
  🐾 Another Cat
</button>

    </div>
  );
}

export default App;