const arr=[1,2,3]
// const mytotal=arr.reduce(function(acc,currval){
//     console.log(`acc:${acc} and currval:${currval}`)
//     return acc+currval
// },0)
// console.log(mytotal);


//using the arrow function
const myTotal=arr.reduce((acc,curr)=>(acc+curr),0)
console.log(myTotal);


//shopping cart example
const shoppingCart=[
    {
        itemName:"js course",
        price:4500
    },
    {
        itemName:"app course",
        price:6500
    },
    {
        itemName:"mobile course",
        price:9500
    }
]
const total=shoppingCart.reduce((acc,item)=>(acc+item.price),0)
console.log(total);
