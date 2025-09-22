let marks = Array(6);
console.log(marks)
marks = new Array(20,30,40,50,60,70)
console.log(marks)
marks = [20,30,40,60,70,80]
console.log(marks)
console.log(marks[5])
console.log(marks.length)
//add element in array
marks.push(90)
console.log(marks)
//delete last element
marks.pop()
console.log(marks)
//add element in the begining of the array
marks.unshift(10)
console.log(marks)

//to get index - 
marks.indexOf(50)
console.log(marks)
//to check whether value is present in array or not
console.log(marks.includes(100))

//get subarray from given array
marks.slice(2,5)

for (let i=0 ; i < marks.length;i++){
    console.log(marks[i])
}

//filter , map, reduce
//reduce = to get sum of all the array items
//filter = Select items that match a condition , Subset of original array
// map = Transform each item & Same length array

let score = [60,71,81,90,35,78]
console.log(score.reduce((acc , num) => acc + num , 0))
console.log(score.filter(ss=>ss%2==0))
let filteredScore = score.filter(ss=>ss%2==0)
let mappedscore = filteredScore.map(ss => ss * ss)
console.log(mappedscore)

//Sort array - string
let fruits = ["Banana", "Orange", "Watermelon","Mango","Kiwi","Gauva","Strowberry"]
console.log(fruits.sort)
var numArray = [40,30,3,60,20,51,80]
console.log(numArray.sort)

numArray.sort(function(a,b){
    return a-b
})

numArray.sort((a,b)=> a-b)  // way to sort numbers - bubble sort

//reverse string or array
numArray.reverse();
console.log(numArray)



















