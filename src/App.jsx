import { useState } from "react";
import cats from "./cats";
import captions from "./captions";

function App() {

  const [currentCat, setCurrentCat] = useState(
    cats[0]
  );

  const [currentCaption, setCurrentCaption] =
  useState(captions[0]);

function chooseRandomCat() {

  const randomCat =
    cats[Math.floor(Math.random() * cats.length)];

  const randomCaption =
    captions[Math.floor(Math.random() * captions.length)];

  setCurrentCat(randomCat);

  setCurrentCaption(randomCaption);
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
  src={currentCat}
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
      {currentCaption}
    </h2>
      <h2>{currentCaption}</h2>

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