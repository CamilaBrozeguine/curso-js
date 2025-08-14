let num=[5,8,2,9,3]
num[3]=6
num.push(7)//ultima posição
//5,8,4,6,7
num.sort()//ordem crescente
let pos = num.indexOf(8)
if(pos=== -1 ){
    console.log(`O valor não foi encontrado`)
}else{
    console.log(`O valor esta na posição ${pos}`)
}
console.log(`O valor 8 esta na posição ${pos}`)
console.log(`nosso vetor é ${num}`)
console.log(`O vetor tem ${num.length} posições`)
console.log(`O primeiro valor do vetor é ${num [0]}`)