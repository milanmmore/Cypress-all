//Calculate basic statistics (total, max, min) using for loop and if else condition logics
//Create an array called expenses that contains at least 5 different expense amounts.
//Calculate the total expenses by summing all the elements of the array.
//Find the highest and lowest individual expenses within the array.

let expenses = [1000.50, 450.90, 200, 700.91, 860]
totalExpenses = expenses.reduce((acc , num) => acc + num, 0)
console.log("total is " + totalExpenses)
let sortedExp = expenses.sort((a, b) => a-b)
console.log(sortedExp[0])
console.log(sortedExp[4])

