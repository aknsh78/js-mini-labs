// const score=400
// console.log(score);

// const bal= new Number(200)// 200
// console.log(bal);//new object define of number type [Number: 200]
// console.log(bal.toString())//200
// console.log(typeof bal.toString())//string
// console.log(bal.toString().length)//3
// console.log(bal.toFixed(2))//200.00 precision value is 2 
// const ano=1123.894434
// console.log(ano.toPrecision(3))//1.12e+3 in this case number in toPrecision tell digits strating which you want to precise

// const hun=1000000
// console.log(hun.toLocaleString());//default english type
// console.log(hun.toLocaleString('en-IN'));
//Number. in console 

//+++++++++++Maths+++++++++++++++++++++++++//
console.log(Math)

console.log(Math.abs(-4));
console.log(Math.round(4.9));
console.log(Math.ceil(3.2));
console.log(Math.floor(5.23));
console.log(Math.min(2,4,62,1));
console.log(Math.max(2,4,62,1));
console.log(Math.random());//between 0 and 1
console.log((Math.random()*10)+1);//1 digit shift to avoid 0.01 type cases min value 1 
console.log(Math.floor(Math.random()*10)+1);

const min=10
const max=20

console.log(Math.floor(Math.random()*(max-min+1))+min)




