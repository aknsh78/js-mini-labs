//  const user={
//     username:"akansha",
//     price:234,
//     welcomeMessage: function(){
//         console.log(`${this.username}, welcome to website`);
//         console.log(this);
        
//     }

//  }

// // user.welcomeMessage()
// // user.username="sam"
// // user.welcomeMessage()


// console.log(this);//{} empty object in node environment

// function chai()
// {
//     let username="mansi"
//     console.log(this.username);//undefined
// }
// chai();

//************arrow function***************************/

// const chai=function()
// {
//     let username="mansi"
//     console.log(this.username);//undefined
// }
// chai()

//arrow function
// const chai=()=>{
//     let username="mansi"
//     // console.log(this.username);//undefined
// }
// chai()
// const chai=()=>{
//     let username="mansi"
//     console.log(this);//{}
// }
// chai()

///**********Arrow function******************* */

// const add=(num1,num2)=>{
//     return num1+num2;
// }
// console.log(add(3,4));//7


//implicit return
//const add=(num1,num2)=> num1+num2;
// const add2=(num1,num2)=> (num1+num2);

// console.log(add2(3,4));//7
 

//if we want to return object we have to wrap it in parenthesis
//const addTwo=(num1,num2)=>{ username:"hitesh"}//undefined
const addTwo=(num1,num2)=>({ username:"hitesh"})//{ username: 'hitesh' }

console.log(addTwo(3,5))

// const myarr=[2,3,4,5,6]
// myarr.forEach(()=>())