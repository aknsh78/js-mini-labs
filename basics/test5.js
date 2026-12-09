//1*) on the basis of how the data is stored in the memory and how can we acces is it is categorized

// const { captureOwnerStack } = require("react");

// //# Primitive(7) : call by value
// // String
// // Number 
// // Boolean
// // null
// //undefined
// //Symbol: make the value unique
// //BigInt



// //
// const score=100;
// const scoreValue=100.34;

// const isLog=true;
// const outsideTemp=null;
// let userEmail;

// const id=Symbol('123')
// const anotherid= Symbol('123')
// console.log(id==anotherid)//return value is different

// const bigNumber=234514513545n;//BigInt

// //#Reference (Non-Primitive)
// // Array
// // Object
// // Functions

// const heroes=["apple","mango","litchi"];
// let myObj={
//     name:"akansha",
//     age:21,
// }

// const myFunction=function ()
// {
//     console.log("hello");
// }

// console.log(typeof bigNumber); 
// console.log(typeof outsideTemp); //null datatype is object
// console.log(typeof scorevalue); 

// //non primitive datatype is function function return is object function
// console.log( typeof heroes)//object

// console.log( typeof myObj)//object
// console.log( typeof myFunction)//function object
// console.log(typeof anotherid)

//++++++++++++++++Memory+++++++++++++++++++++++++++++++++++//

// Stack  (Primitive)-------------------> variable declare you get copy
// Heap (Non primitive type)---------------> change in original value

// let myYoutubename="mansi"

// let anothername=myYoutubename
// console.log(anothername)

// let myYoutubename="mansi"

// let anothername=myYoutubename// a copy of myYoutubename is given
// anothername="shruti"//change is done to copy
// console.log(myYoutubename)
// console.log(anothername)

//non primitive
let userOne={
    email:"mansi@gmail.com",
    upi:"user@ybl",
}
let userTwo=userOne;
userTwo.email="hitesh@gmail.com"
console.log(userOne.email)
console.log(userTwo.email)