// 1. Função original do botão "Experimentar DOM"
function alterarPagina() {
    let titulo = document.getElementById("titulo");
    titulo.textContent = "Conseguimos alterar a página para salmão!";

    let pagina = document.getElementById("pagina");
    pagina.style.backgroundColor = "#ffab91";
}

// 2. Nova função para os botões Amarelo, Turquesa e Lilás
function mudarCor(novaCor, novoTexto) {
    let titulo = document.getElementById("titulo");
    let pagina = document.getElementById("pagina");

    titulo.textContent = novoTexto;
    pagina.style.backgroundColor = novaCor;
}

// 3. Nova função para o botão "Voltar ao Início"
function voltarInicio() {
    let titulo = document.getElementById("titulo");
    let pagina = document.getElementById("pagina");

    titulo.textContent = "Apresentação Oral de JavaScript";
    pagina.style.backgroundColor = "#81dafa";
}