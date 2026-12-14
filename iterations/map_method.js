//Map method
const myNums=[1,2,3,4,5,6,7,8,9,10]
//const newNums=myNums.map((num)=>(num+10))
//console.log(newNums)

//using for Each
const emp=[]
myNums.forEach((num) => {
    const item=num+10;
    emp.push(item);
})
//console.log(emp)

//********************chaining************* */

const newNUMs=myNums
                .map((num)=> num*10)
                .map((num)=>num+1)
                .filter( (num)=>(num>=40))
console.log(newNUMs)