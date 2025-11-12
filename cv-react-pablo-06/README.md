# 📘 cv-react-pablo-06

## 🧠 Descripción del proyecto
Este proyecto corresponde a la actividad **GA1-220501096-03-AA1-EV06**:  
**“Construcción de Componentes dinámicos en React – Renderizado condicional y renderizado de listas.”**

El objetivo es crear una interfaz de currículum (CV) dinámica utilizando **React con Vite**, aplicando:
- Renderizado condicional (`if`, operadores ternarios).
- Renderizado de listas (`map()`).
- Buenas prácticas de componentes funcionales y control de versiones con Git.

Cada sección del CV (Experiencia, Educación y Stack de Tecnologías) se genera dinámicamente desde arreglos de datos en JavaScript.

---

## ⚙️ Tecnologías utilizadas
- ⚛️ **React + Vite**  
- 💻 **JavaScript (ES6+)**  
- 🎨 **CSS (estilos en línea)**  
- 🧾 **Git y GitHub**

---

## 📂 Estructura del proyecto

cv-react-pablo-06/
├── src/
│ ├── components/
│ │ ├── Experiencia.jsx
│ │ ├── Educacion.jsx
│ │ └── StackTecnologias.jsx
│ ├── App.jsx
│ └── main.jsx
├── package.json
└── README.md


## 🚀 Instrucciones para ejecutar el proyecto

1. **Clonar el repositorio desde GitHub**
   ```bash
   git clone https://github.com/tu-usuario/cv-react-pablo-06.git
   cd cv-react-pablo-06
Instalar dependencias

bash
Copiar código
npm install
Ejecutar en modo desarrollo

bash
Copiar código
npm run dev
Abrir en el navegador
👉 http://localhost:5173

🧩 Descripción de los componentes
🧱 Experiencia.jsx
Contiene un arreglo de objetos con 10 cargos laborales o proyectos.
Cada uno muestra cargo, empresa, año y una breve descripción.

🎓 Educacion.jsx
Lista de formación académica, cursos y talleres.
Usa .map() para renderizar dinámicamente cada elemento.

⚙️ StackTecnologias.jsx
Renderiza una lista de tecnologías dominadas.
Cada etiqueta cambia de color según su tipo:

🟩 Frontend → verde

🟦 Backend → azul

🟧 Herramienta → naranja

📸 Captura del resultado final
![alt text](image.png)
![alt text](image-1.png)



🧾 Autor
👤 Pablo Fuenmayor
📘 Programa: Tecnólogo en Administración de Empresas
🏫 SENA – 2025
📅 Proyecto elaborado como práctica de React (Renderizado condicional y de listas)

🪄 Commits esperados
feat: componente Experiencia dinamico con 10 cargos definidos

feat: componente Educacion dinamico con formación complementaria

feat: componente StackTecnologias dinamico y con renderizado condicional

docs: actualización del README con instrucciones y captura del resultado

