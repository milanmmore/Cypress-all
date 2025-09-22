const classObj = require("./classObj")

class inheritance extends classObj

{
    get location(){
        return "BlueCross"
    }
    constructor(firstname, lastname)
    {
        //call parent class constructor
        super(firstname, lastname)
    }
}

let pet = new inheritance("sam", "sam")
console.log(pet.fullname())
console.log(pet.location)


