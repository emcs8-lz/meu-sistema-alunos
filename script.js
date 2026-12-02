
const form = document.getElementById("formAluno");
const lista = document.getElementById("listaAlunos");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const matricula = document.getElementById("matricula").value;
    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;
    const curso = document.getElementById("curso").value;
    const nascimento = document.getElementById("nascimento").value;

    const aluno = document.createElement("li");

    aluno.innerHTML = `
        <strong>Nome:</strong> ${nome}<br>
        <strong>Matrícula:</strong> ${matricula}<br>
        <strong>E-mail:</strong> ${email}<br>
        <strong>Telefone:</strong> ${telefone}<br>
        <strong>Curso:</strong> ${curso}<br>
        <strong>Nascimento:</strong> ${nascimento}
        <hr>
    `;

    lista.appendChild(aluno);

    form.reset();

    alert("Aluno cadastrado com sucesso!");

});
