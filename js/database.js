
function criarConta() {
    let nomeCadastro = document.getElementById("nomeCadastro").value;
    let emailCadastro = document.getElementById("emailCadastro").value;
    let senhaCadastro = document.getElementById("senhaCadastro").value;
    let usuario = {
        nome: nomeCadastro,
        email: emailCadastro,
        senha: senhaCadastro
    };
    let dados = JSON.stringify(usuario);
    localStorage.setItem("usuario", dados);
    alert("Conta criada com sucesso!");
}
let dados = localStorage.getItem("usuario");

