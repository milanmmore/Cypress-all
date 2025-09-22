//Apply transformations and calculations to array elements, and filter elements based on a condition
//You have an array called productPrices with various product prices.
//Apply a 10% discount to all prices using the map method and store the results in a new array called discountedPrices.
//Use the filter method to create a new array called affordableProducts containing only products priced below $50
//Calculate the total cost of all items in the affordableProducts array using the reduce method.

let productPrices = [1000, 200.50, 40, 52.99, 30.20]
let discountedPrices = productPrices.map(price => price * 0.9)
let affordableProducts = discountedPrices.filter(price => price < 50 )
let totalCost = affordableProducts.reduce((acc,num) => acc + num, 0)
console.log(discountedPrices)
console.log(affordableProducts)
console.log(totalCost)

