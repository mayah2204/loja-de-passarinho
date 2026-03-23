function boasVindas() {
    const nome = document.getElementById("nomeUsuario").value.trim();
    const resultado = document.getElementById("resultado");

    if (nome === "") {
        resultado.innerText = "Digite seu nome para continuar!";
        return;
    }

    resultado.innerText = `Bem-vindo, ${nome}! Escolha sua ave 🐦`;
}

function comprar(produto) {
    alert(`Você escolheu comprar: ${produto}`);
}