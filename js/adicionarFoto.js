let inputFoto = document.getElementById("inputFoto");
let previewFoto = document.getElementById("previewFoto");
let iconeCamera = document.getElementById("iconeCamera");

inputFoto.addEventListener("change", function() {
    let arquivo = inputFoto.files[0]; //o 0 e para pegar o primeiro arquivo selecionado
    if (arquivo) {
        let imagem = URL.createObjectURL(arquivo);
        previewFoto.src = imagem;
        iconeCamera.style.display = "none";
    }
});