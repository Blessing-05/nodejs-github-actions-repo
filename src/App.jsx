import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="app">
      <p className="eyebrow">GITHUB ACTIONS PRACTICE PROJECT</p>
      <h1>Welcome to devops channel!</h1>
      <p className="intro">
        A small application for practising automated tests and CI workflows.
      </p>

      <section className="counter" aria-label="Counter">
        <p>You clicked the button:</p>
        <output aria-label="Click count">{count}</output>
        <button onClick={() => setCount((current) => current + 1)}>
          Click me
        </button>
      </section>

      <p className="footer">Make a change, test it, and let automation check it.</p>
    </main>
  );
}