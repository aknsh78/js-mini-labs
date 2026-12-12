//object

//singleton
// Object.create()// constructor method through

//object literals
// const jsuser={
//     name:"mansi",
//     age:"21",
//     "full name":"mansi kukshal",
//     location:"ghaziabad",
//     email:"akansha@gmail.com",
//     isLoggedIn:false,
//     lastLoginDays:["Monday","Saturday"]
// }
// console.log(jsuser.email)
// console.log(jsuser["email"])
// console.log(jsuser["full name"])//by other cannot write gives error

//object literals
const sym=Symbol("key1")//symbol define
const jususer={
    name:"manvi",
    "full name":"manvi chahuhan",
    email:"manvi@gmail.com",
    [sym]:"mykey1",//act like keys
    age:18,
    lastlogin:["mon","tue"]
}
console.log(jususer.name)
console.log(jususer["name"])
console.log(jususer["full name"])
// console.log(jususer.sym)// take as string sym: 'mykey1',
// console.log(typeof jususer.sym)//string

console.log(jususer[sym])//printing symbol key [Symbol(key1)]: 'mykey1'

jususer.email="hitech@gail.com"
// Object.freeze(jususer)
jususer.email="nilesh@gail.com"
console.log(jususer)

//adding function in object
jususer.greeting=function()
{
    console.log("Hello there")
}
console.log(jususer.greeting);//undefined when refer to method . Function (anonymous)] function not executed only function refernce has come
console.log(jususer.greeting());

jususer.greetingTwo=function()
{
    console.log(`Hello there, ${this.name}`);//object properties using this
}
console.log(jususer.greetingTwo());
