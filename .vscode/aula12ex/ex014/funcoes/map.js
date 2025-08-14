

const numbers =[3,5,4,6,7,12,44]

/*const doubleNumbers= numbers .map(function(alem){
    return alem *2
})*/

const doubleNumbers = numbers.map(num => num *2)

//console.log(doubleNumbers)

//Fahrenheit para Celsius

const fahrenheit =[0,32,45,50,75,80,120]

const celsius = fahrenheit.map(alem=> Math.round( (alem-32) * 5/9 ))

console.log(celsius)