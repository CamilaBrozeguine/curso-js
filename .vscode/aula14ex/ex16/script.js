function contar() {
    let inicio = document.getElementById('inicio').value
    let fim = document.getElementById('fim').value
    let passo = document.getElementById('passo').value
    let msg = document.getElementById('n1')

    // Convertendo os valores para número
    inicio = Number(inicio)
    fim = Number(fim)
    passo = Number(passo)

    if (passo <= 0) {
        alert('Passo inválido! Considerando passo = 1')
        passo = 1
    }

    msg.innerHTML = 'Contando: <br>'

    if (inicio < fim) {
        // Contagem crescente
        for (let i = inicio; i <= fim; i += passo) {
            msg.innerHTML += `${i} 👉 `
        }
    } else {
        // Contagem decrescente
        for (let i = inicio; i >= fim; i -= passo) {
            msg.innerHTML += `${i} 👉 `
        }
    }

    msg.innerHTML += '🏁'
}