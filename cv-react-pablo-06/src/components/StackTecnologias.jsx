// src/components/StackTecnologias.jsx
import React from "react";

export default function StackTecnologias() {
  // Lista de tecnologías con su tipo
  const tecnologias = [
    { nombre: "JavaScript", tipo: "frontend" },
    { nombre: "React", tipo: "frontend" },
    { nombre: "Node.js", tipo: "backend" },
    { nombre: "HTML", tipo: "frontend" },
    { nombre: "CSS", tipo: "frontend" },
    { nombre: "MongoDB", tipo: "backend" },
    { nombre: "Git", tipo: "herramienta" },
    { nombre: "GitHub", tipo: "herramienta" },
    { nombre: "Express", tipo: "backend" },
    { nombre: "Vite", tipo: "herramienta" },
  ];

  // Función para asignar color dependiendo del tipo
  const colorEtiqueta = (tipo) => {
    if (tipo === "frontend") return "#4caf50"; // verde
    if (tipo === "backend") return "#2196f3"; // azul
    return "#f39c12"; // naranja (herramienta)
  };

  return (
    <section style={{ marginTop: "20px" }}>
      <h2>Stack de Tecnologías</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {tecnologias.map((tec, index) => (
          <span
            key={index}
            style={{
              backgroundColor: colorEtiqueta(tec.tipo),
              color: "white",
              padding: "6px 12px",
              borderRadius: "12px",
              fontWeight: "bold",
            }}
          >
            {tec.nombre}
          </span>
        ))}
      </div>
    </section>
  );
}
