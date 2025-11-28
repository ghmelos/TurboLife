function adicionar() {
    const marcas = {
        nome: document.getElementById("nome").value,
        paisOrigem: document.getElementById("paisOrigem").value,
        logoUrl: document.getElementById("logoUrl").value,
    };
}

function renderCar(car) {
    const card = document.createElement("div");
    card.className = "card";
}

function abrirCatalogo() {
    carregarMarca();
    document.getElementById("formModal").classList.remove("hidden");
}

function fecharCatalogo() {
    document.getElementById("formModal").classList.add("hidden");
}