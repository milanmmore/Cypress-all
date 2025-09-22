let day = 'Tuesday'
console.log(day.length)

let subday = day.slice(0,3)

console.log(day[1])

//to split string
let splitday = day.split("s")
console.log(splitday[1])

//convert string to number

let aa = "23"
let bb = 24
parseInt(aa)

let cc = bb - parseInt(aa)

console.log(cc.toString)

//concanicate 2 string 

let strnew = "str1" + "str2"

let newquote = day + " is funday"
let val = newquote.indexOf("day")
let count = 0;

while (val !== -1)
{
    count++
    val = newquote.indexOf("day", val+1)
    console.log(count)
}

console.log(count)



let sum1 = function(c,d) {
    return c+d
}


