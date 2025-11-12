// src/components/Educacion.jsx
export default function Educacion() {
  const formacion = [
    { institucion: "SENA", nombre: "Tecnólogo en Administración de Empresas", año: 2023 },
    { institucion: "Platzi", nombre: "Curso de React", año: 2024 },
    { institucion: "Coursera", nombre: "Fundamentos de JavaScript", año: 2023 },
    { institucion: "Udemy", nombre: "Node.js desde cero", año: 2024 },
    { institucion: "Google Actívate", nombre: "Marketing Digital", año: 2022 },
    { institucion: "SENA", nombre: "Gestión Contable", año: 2021 },
    { institucion: "LinkedIn Learning", nombre: "Git y GitHub básico", año: 2024 },
    { institucion: "FreeCodeCamp", nombre: "Responsive Web Design", año: 2023 },
  ];

  return (
    <section>
      <h2>Educación</h2>
      <ul>
        {formacion.map((edu, index) => (
          <li key={index}>
            <strong>{edu.nombre}</strong> — {edu.institucion} ({edu.año})
          </li>
        ))}
      </ul>
    </section>
  );
}
