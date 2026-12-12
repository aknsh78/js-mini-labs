/*********************FUNCTION******************************/


//  function greet()
//  {
//     console.log("Hi");
//  }
//  greet()


// function addTwoNumbers(num1, num2)
// {
//     console.log(num1+num2);//15
// }
// const result=addTwoNumbers(10,5);
// console.log(result);//unfdefined

// function addTwoNumbers(num1, num2) {
//     let result = num1 + num2;
//     return result;
//     console.log("HI");//after return nothing will be printed

// }
// const result = addTwoNumbers(10, 5);
// console.log(result);

// function addTwoNumbers(num1, num2) {
//     return num1 + num2;
    

// }
// const result = addTwoNumbers(10, 5);
// console.log(result);


// function loginUserMessage(username)
// {
    
//     return `${username} just logged in`;
// }
// //console.log(loginUserMessage("Akansha"));   
// console.log(loginUserMessage());  //undefined just logged in



// function loginUserMessage(username)
// {
//     if(!username/*username===undefined*/){
//         console.log("Please enter a username");
//         return
//     }
//     return `${username} just logged in`;
// }
// console.log(loginUserMessage());//undefined


// function loginUserMessage(username="sam")
// {
//     if(!username/*username===undefined*/){
//         console.log("Please enter a username");
//         return
//     }
//     return `${username} just logged in`;
// }
// console.log(loginUserMessage());//undefined


//rest operator
// function calculateCartPrice(...num1)
// {
//     return num1
// }
// console.log(calculateCartPrice(152,200,23323,657,72145,500));//[ 152, 200, 23323, 657, 72145, 500 ]

// function calculateCartPrice(val1,val2,...num1)
// {
//     return num1
// }
// console.log(calculateCartPrice(152,200,23323,657,72145,500));//[ 23323, 657, 72145, 500 ]



// const user={
//     username:"mansi",
//     price:2781
// }
// function handleObject(anyobject){
//     console.log(`Username is :${anyobject.username} and price is ${anyobject.price}`);
    
// }
// handleObject(user);//Username is :mansi and pprice is 2781.  otherwise undefined if not present that field eg Username is :mansi and price is undefined

// handleObject({
//     username:"sam",
//     price:234
// })//Username is :sam and price is 234

const myNew=[23,525,625,53]

function returnSecondvalue(getarray)
{
    return getarray[1];
}
// console.log(returnSecondvalue(myNew));//525
console.log(returnSecondvalue([23,525,625,53]));