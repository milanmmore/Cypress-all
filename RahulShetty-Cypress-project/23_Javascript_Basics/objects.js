//object is collection of properties
const obj = require("./classObj")

let person = {
    firstname: "Milan",
    lastname: "More",
    age: 16
}
console.log(person.lastname)
console.log(person['lastname'])

person.gender = "female"

console.log(person)

delete person.gender

console.log(person)

//find out property exists or  not

console.log('gender' in person)

let cobj = new obj("First", "Last")
console.log(cobj.fullname())





