let numeros = [1, 2, 3, 4, 5];

let dobrados = numeros.map(n => n * 2); 
let pares = numeros.filter(n => n % 2 === 0);
let soma = numeros.reduce((acc, n) => acc + n, 0); 



let nomes = ["camila" , "casa" , "melancia" , "livros" , "arte" ,"front-end"];

let inicial= "c";

let iniciais = nomes.filter(nome=> nome[0] === inicial);

//console.log(iniciais);

let usuarios = [
    {nome: "Camila" , idade: 18},
    {nome: "Pedro" , idade: 18},
    {nome: "fernanda" , idade:18},
    {nome: "Bruna" , idade: 20},
    {nome: "Arthur" , idade: 13}
]

let novousu = prompt("qual seu nome e idade?")
if(usuarios >= 18){
console.log("Parábens vc pode se cadastrar no nosso site")
}else{
    console.log("ops idade insuficiente para cadastro")
}
