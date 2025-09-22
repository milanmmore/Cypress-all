module.exports =  class classObj
{
    
    age = 25

    get location() {
        return "Canada"
    }

    constructor(firstName, lastName)
    {
        this.firstname = firstName
        this.lastname = lastName
    }
  

    fullname() {
        this.fullname = this.firstname + " " + this.lastname;
        return this.fullname;
    }
}

/*
let obj1 = new classObj("Milan", "More")
console.log(obj1.age)
console.log(obj1.location)
console.log(obj1.fullname()) */
