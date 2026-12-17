function login() {
    let emailLogin = document.getElementById("emailLogin").value;
    let senhaLogin = document.getElementById("senhaLogin").value;
    let dados = localStorage.getItem("usuario");
    if (dados === null) {
        console.log("nenhuma conta");
        return;
    }
    let usuario = JSON.parse(dados); //parse: jason > objeto 
    if (
        emailLogin === usuario.email &&
        senhaLogin === usuario.senha
    ) {
        window.location.href = "/html/Tarefas.html";
    } else {
        console.log("erro senha ou email");
    }
}