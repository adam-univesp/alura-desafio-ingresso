function comprar() {
    const ingresso = document.getElementById("tipo-ingresso").value;
    const quantidade = Number(document.getElementById("qtd").value);
    const ingressosDisponiveis = document.getElementById(`qtd-${ingresso}`);

    if (Number(ingressosDisponiveis.innerHTML) < quantidade) {
        alert("Sem ingresso disponível!");
    } else {
        ingressosDisponiveis.innerHTML = Number(ingressosDisponiveis.innerHTML) - quantidade;
    }

}