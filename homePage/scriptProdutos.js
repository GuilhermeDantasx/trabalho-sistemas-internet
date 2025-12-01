async function carregarProdutos() {
    const resposta = await fetch("/produtos");
    const produtos = await resposta.json();

    const container = document.querySelector(".grade-produtos");

    container.innerHTML = ""; // Limpa os produtos que estavam no HTML

    produtos.forEach(prod => {
        container.innerHTML += `
            <div class="produto">
                <img src="${prod.imagem}" alt="${prod.nome}" width="300">
                <h3>${prod.nome}</h3>
                <p>R$ ${prod.preco.toFixed(2)}</p>
                <button>Adicionar ao carrinho</button>
            </div>
        `;
    });
}

window.onload = carregarProdutos;
