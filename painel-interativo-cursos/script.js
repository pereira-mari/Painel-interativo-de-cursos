const titulo = document.getElementById("titulo-principal");
const subtitulo = document.querySelector("#subtitulo");
const campoBusca = document.querySelector("#campo-busca");
const filtroArea = document.querySelector("#filtro-area");
const mensagem = document.querySelector("#mensagem");
const lista = document.querySelector("#lista-cursos");
const formulario = document.querySelector("#form-cadastro");
const btnTema = document.querySelector("#btn-tema");
const btnLimpar = document.querySelector("#btn-limpar");

titulo.textContent = "Cursos do IFPB Cajazeiras";

btnTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-alternativo");
  });

titulo.classList.add("destaque");
console.log(titulo.classList.contains("destaque")); // true
titulo.classList.remove("destaque");
console.log(titulo.classList.contains("destaque")); // false

campoBusca.addEventListener("input", () => {
    const textoBusca = campoBusca.value.toLowerCase().trim();

    const cursos = document.querySelectorAll(".card-curso");

    cursos.forEach((curso) => {
        const nomeCurso = curso.querySelector("h2").textContent.toLowerCase();

        if (nomeCurso.includes(textoBusca)) {
            curso.style.display = "block";
        } else {
            curso.style.display = "none";
        }
    });
});
