console.log("Hello world")

//These are comments
/*
these are block comments
*/

//What is difference between var , let and Const 
//disadvatages of var - Function-scoped instead of block-scoped:, This can lead to unintended variable access outside of expected scopes.
//                      If you try to access a var variable before its declaration, it will return undefined instead of throwing an error.
//                      Can be re-declared in the same scope, which may overwrite values unintentionally.
//                      If var is declared outside of a function, it becomes a global variable, leading to potential conflicts and unintended behaviors.

let a = 3;
console.log(a);
let b = "test"
console.log(b);
let c = true;
console.log(c);
console.log(!c);

const flag=true;
if (!flag)
{
    console.log("conditions sartisfied")
}
else
{
    console.log(flag);
    console.log("condition not satisfied");
}

//for , while , do while loop, if condition (&& , || )

for (let k =1; k<=10; k++)
{
    if (k%2 == 0 &&  k%5 == 0)
    {
        console.log(k)
    }
}
//infinite loop
while (a < 10)
{
    console.log("aI am inside Loop" + a)
    a++
}

do 
{ 
    a++ 
    console.log("inside do while" + a)
  
} while (a > 11)

while (a > 11)
   {
    a++
 console.log("inside while loop" + a)
   }







