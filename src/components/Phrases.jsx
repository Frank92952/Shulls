import React from "react";
import "./Phrases.css";

const Phrases = () => {
  const phrases = [
    "Isabel, no sé si es coincidencia, pero cada vez que hablamos el tiempo se pasa volando.",
    "Isabel, todavía nos estamos conociendo… y eso es justamente lo que lo hace interesante.",
    "No prometo jugar bien, Isabel, pero sí hacer que cada charla valga la pena.",
    "Isabel, hay algo en tu forma de hablar que dan ganas de seguir descubriendo.",
  ];

  return (
    <div className="container">
      <h2>Palabras escritas desde lo más profundo de mi corazón</h2>
      <div className="phrases-container">
        {phrases.map((phrase, index) => (
          <div key={index} className="phrase-card">
            <p>{phrase}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Phrases;
