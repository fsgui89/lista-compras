const produtoInput = document.getElementById("produtoInput");
const adicionarButton = document.getElementById("adicionarButton");
const limparButton = document.getElementById("limparButton");
const listaProdutos = document.getElementById("listaProdutos");

const listaCompras = [];

function adicionarProduto() {
    const produto = produtoInput.value;

    if (produto.trim() === "") {
        alert("Digite algum produto!");
        return;
    }

    const novoProduto = {
        nome: produto,
        comprado: false
    };

    listaCompras.push(novoProduto);

    produtoInput.value = "";

    mostrarProdutos();
}

function mostrarProdutos() {
    listaProdutos.innerHTML = "";

    for (let i = 0; i < listaCompras.length; i++) {
        const item = document.createElement("li");

        const check = document.createElement("span");
        check.classList.add("check");

        const textoProduto = document.createElement("span");
        textoProduto.classList.add("texto-produto");
        textoProduto.textContent = listaCompras[i].nome;

        if (listaCompras[i].comprado === true) {
            item.classList.add("comprado");
        }

        item.addEventListener("click", function() {
            listaCompras[i].comprado = !listaCompras[i].comprado;
            mostrarProdutos();
        });

        item.appendChild(check);
        item.appendChild(textoProduto);

        listaProdutos.appendChild(item);
    }
}

function limparLista() {
    listaCompras.length = 0;
    mostrarProdutos();
}

adicionarButton.addEventListener("click", adicionarProduto);
limparButton.addEventListener("click", limparLista);