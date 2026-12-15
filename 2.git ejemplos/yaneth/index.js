const courses = {
  fundamentos: {
    title: "Java desde cero",
    topics: ["Instalación del JDK y primer programa", "Tipos de datos, variables y operadores", "Condicionales y bucles", "Métodos y arreglos"],
    project: "Crea una calculadora de consola con un menú de operaciones."
  },
  objetos: {
    title: "Java orientado a objetos",
    topics: ["Clases, objetos y constructores", "Encapsulamiento y composición", "Herencia, interfaces y polimorfismo", "Colecciones y manejo de excepciones"],
    project: "Desarrolla un catálogo que permita registrar, buscar y prestar libros."
  },
  spring: {
    title: "Spring Boot y APIs REST",
    topics: ["Estructura de un proyecto Spring Boot", "Controladores REST y servicios", "Persistencia con Spring Data JPA", "Validación de peticiones y pruebas de la API"],
    project: "Construye una API REST para administrar un inventario."
  }
};

const dialog = document.querySelector("#temario");
const dialogTitle = document.querySelector("#dialog-title");
const dialogTopics = document.querySelector("#dialog-topics");
const dialogProject = document.querySelector("#dialog-project");

document.querySelectorAll("[data-course]").forEach((button) => {
  button.addEventListener("click", () => {
    const course = courses[button.dataset.course];
    dialogTitle.textContent = course.title;
    dialogTopics.replaceChildren(...course.topics.map((topic) => {
      const item = document.createElement("li");
      item.textContent = topic;
      return item;
    }));
    dialogProject.textContent = course.project;
    dialog.showModal();
  });
});

const run = document.querySelector(".run");
const output = document.querySelector("#console");
run.addEventListener("click", () => {
  output.hidden = !output.hidden;
  run.setAttribute("aria-expanded", String(!output.hidden));
  run.textContent = output.hidden ? "Ver salida" : "Ocultar salida";
});
