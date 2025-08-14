let nu = document.getElementById('nu')
let lista = document.getElementById('flista')
let res = document.getElementById('res')
let valores = []

function isNumero(n) {
  return Number(n) >= 1 && Number(n) <= 100
}

function inLista(n, l) {
  return l.indexOf(Number(n)) !== -1
}

function adicionar() {
  if (isNumero(nu.value) && !inLista(nu.value, valores)) {
    valores.push(Number(nu.value))
    let item = document.createElement('option')
    item.text = `Valor ${nu.value} adicionado`
    lista.appendChild(item)
    res.innerHTML = ''
  } else {
    window.alert('Valor inválido ou já incluído na lista.')
  }
  nu.value = ''
  nu.focus()
}

function finalizar() {
  if (valores.length == 0) {
    window.alert('Adicione valores antes de finalizar.')
  } else {
    let tot = valores.length
    let maior = valores[0]
    let menor = valores[0]
    let soma = 0

    for (let pos in valores) {
      soma += valores[pos]
      if (valores[pos] > maior) maior = valores[pos]
      if (valores[pos] < menor) menor = valores[pos]
    }

    let media = soma / tot

    res.innerHTML = ''
    res.innerHTML += `<p>Ao todo, temos ${tot} número(s) cadastrados.</p>`
    res.innerHTML += `<p>O maior número informado foi ${maior}.</p>`
    res.innerHTML += `<p>O menor número informado foi ${menor}.</p>`
    res.innerHTML += `<p>Somando todos os valores, temos ${soma}.</p>`
    res.innerHTML += `<p>A média dos valores é ${media.toFixed(2)}.</p>`
  }
}