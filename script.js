
const formulario = document.getElementById("formAluno");
const lista = document.getElementById("listaAlunos");

let alunos = [];

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!nome || !email) {
        alert("Preencha todos os campos!");
        return;
    }

    alunos.push({ nome, email });

    lista.innerHTML = "";

    alunos.forEach(function(aluno) {
        const item = document.createElement("li");
        item.textContent = aluno.nome + " - " + aluno.email;
        lista.appendChild(item);
    });

    formulario.reset();
    alert("Aluno cadastrado com sucesso!");
});
