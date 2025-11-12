// src/App.jsx
import Experiencia from "./components/Experiencia";
import Educacion from "./components/Educacion";

function App() {
  return (
    <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Mi Currículum</h1>
      <Experiencia />
      <Educacion />
    </main>
  );
}

export default App;
