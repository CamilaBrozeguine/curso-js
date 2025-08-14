function tabuada() {
    let num = document.getElementById('num').value
    let val = document.getElementById('val').value
    let res = document.getElementById('res').value

    

    if (num === '') {
        alert('Por favor ,digite um número!')
        return
    }

    num = Number(num)
    res.innerHTML = '' // Limpa o conteúdo anterior

    for (let i = 1; i <= 10; i++) {
        res.innerHTML += `${num} x ${i} = ${num * i} <br>`
    }
}

/*while(i <= 10){
let item= document.creatElement('opition)
item.text =${num} * ${i}={num*i}
tabuada.appenChild(item)
item.value = `tabuada ${i}`
i++
}*/
//mas tem que ter um select em html e um option com uma frase pra ficar bom