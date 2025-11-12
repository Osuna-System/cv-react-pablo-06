export default function Experiencia() {
  const experiencias = [
    { cargo: "Vendedor", empresa: "Tienda de Celulares", año: 2022, descripcion: "Atención al cliente y venta de equipos móviles." },
    { cargo: "Recaudador", empresa: "Ferry del Caribe", año: 2021, descripcion: "Cobro de tiquetes y control de abordaje." },
    { cargo: "Asistente Administrativo", empresa: "Empresa ABC", año: 2023, descripcion: "Gestión de documentos y apoyo contable." },
    { cargo: "Proyecto React", empresa: "Portafolio Personal", año: 2024, descripcion: "Creación de una app web con React y Vite." },
    { cargo: "Proyecto Node.js", empresa: "Freelance", año: 2024, descripcion: "Desarrollo backend con Express y base de datos." },
    { cargo: "Auxiliar Contable", empresa: "ServiCont", año: 2020, descripcion: "Conciliaciones bancarias y registro de movimientos." },
    { cargo: "Gestor de Inventario", empresa: "TechStore", año: 2020, descripcion: "Control de stock y órdenes de compra." },
    { cargo: "Practicante Administrativo", empresa: "Cámara de Comercio", año: 2019, descripcion: "Apoyo en gestión documental y atención al público." },
    { cargo: "Proyecto Web", empresa: "Portafolio", año: 2024, descripcion: "Sitio web responsive con HTML, CSS y JS." },
    { cargo: "Voluntario", empresa: "Evento Local", año: 2022, descripcion: "Apoyo logístico y orientación a asistentes." },
  ];

  return (
    <section>
      <h2>Experiencia Laboral</h2>
      <ul>
        {experiencias.map((exp, index) => (
          <li key={index}>
            <strong>{exp.cargo}</strong> - {exp.empresa} ({exp.año})
            <br />
            <small>{exp.descripcion}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
