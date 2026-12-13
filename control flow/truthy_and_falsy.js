const userEmail=[]
if(userEmail)
{
    console.log("got user email")
}
else{
    console.log("Do not have user email")
}
// if(userEmail.length===0)
// {
//     console.log("Array is empty");
// }

const emptyObject={}
if(Object.keys(emptyObject).length===0){
    console.log("Object is empty");
}

//nullish coalescing operator 
// let val1;
// val1=5??10

// val1=null??10;//10
// val1=undefined??15//15
// val1=null??2??19
// console.log(val1);

//Terniary Operator
const price=100;
price>=80 ? console.log("more than 80"): console.log("less than 80")