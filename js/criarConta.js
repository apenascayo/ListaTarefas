
function criarConta() {
    let nomeCadastro = document.getElementById("nomeCadastro").value;
    let emailCadastro = document.getElementById("emailCadastro").value;
    let senhaCadastro = document.getElementById("senhaCadastro").value;
    let usuario = {
        nome: nomeCadastro,
        email: emailCadastro,
        senha: senhaCadastro
    };
    let dados = JSON.stringify(usuario); //stringify: objeto > jason
    localStorage.setItem("usuario", dados);
    alert("conta criada");
}
let dados = localStorage.getItem("usuario");
console.log(dados);

