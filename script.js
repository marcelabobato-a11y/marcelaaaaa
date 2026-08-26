// Seleciona todos os artigos do blog
const artigos = document.querySelectorAll("article");

// Percorre cada artigo
artigos.forEach((artigo) => {

    // Seleciona os botões dentro do artigo
    const botoes = artigo.querySelectorAll(".interacao button");

    // Adiciona um evento para cada botão
    botoes.forEach((botao) => {

        botao.addEventListener("click", () => {

            // Seleciona o número dentro do botão
            const contador = botao.querySelector("span");

            // Converte o valor atual para número
            let quantidade = Number(contador.textContent);

            // Aumenta a quantidade
            quantidade++;

            // Atualiza o contador na tela
            contador.textContent = quantidade;

        });

    });

});