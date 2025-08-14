//encontrar um valor cumulativo contatenado com base em um valor

const fulgete =[
    {pais: "Russia" , lancamentos: 32},
    {pais:"Us" , lancamentos: 23},
    {pais: "China" ,lancamentos: 16},
    {pais: "Europa" , lancamentos: 7},
    {pais: "india" ,lancamentos:4},
    {pais: "Japão" ,lancamentos: 3}
]
const totalLancamentos =fulgete.reduce((prevVal, elem) => prevVal + elem.lancamentos,0)

console.log(totalLancamentos)