//ARRAYS
// const myArr=[0,1,2,3,4,5,true,mansi]
const myArr = [0,1,2,3,4,5]
// console.log(myArr[0])
// // console.log(myArr["one"])

// const myHeroes=["mana","delhi"];
// const myarr2= new Array(1,2,3,4,5)
// console.log(myarr2);

//array methods
// myArr.push(6)
// myArr.push(7)
// myArr.push(8)
// console.log(myArr)
// myArr.pop()
// console.log(myArr)
// myArr.unshift(9)
// console.log(myArr)
// myArr.shift()
// console.log(myArr)

// console.log(myArr.includes(9)); 
// console.log(myArr.indexOf(9)); 
// const newarr=myArr.join()//converts to string
// console.log(myArr)
// console.log(newarr)
// console.log(typeof newarr)

//slice,splice
// console.log("A",myArr);
// const myn1=myArr.slice(1,3);
// console.log(myn1);
// console.log("B",myArr);

// const myn2=myArr.splice(1,3);
// console.log("C",myArr);
// console.log(myn2);

const fruits=["apple","mango","litchi"]
const veggies=["lauki","gajar","tomato"]
// fruits.push(veggies) //aray incide arrray take veggies array as an element
// console.log(fruits) //[ 'apple', 'mango', 'litchi', [ 'lauki', 'gajar', 'tomato' ] ]
// console.log(fruits[3][1]); //gajar

const all=fruits.concat(veggies)// same [ 'apple', 'mango', 'litchi', [ 'lauki', 'gajar', 'tomato' ] ]
console.log(fruits) 
console.log(all)


//using spread operator
const all_new=[...fruits, ...veggies]
console.log(all_new);


const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array= another_array.flat(Infinity)
console.log( real_another_array);


console.log(Array.isArray("Hitesh"))
console.log(Array.from("Hitesh"))
console.log(Array.from({name: "mansi"}))// interesting [] if not specified which one wanted to be array key or value

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3));
