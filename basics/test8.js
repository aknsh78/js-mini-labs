//DATE
let d=new Date()//object or instnce
// console.log(d);
// console.log(d.toString());
// console.log(d.toJSON())
// console.log(d.toDateString())
// console.log(d.toLocaleDateString())
// console.log(d.toLocaleString())
// console.log(typeof d);
// let anotherdate=new Date(2023,0,17)
// let anotherdate=new Date(2023,0,17,5,3)//0: jan
// let anotherdate=new Date("2026-01-29")//yy-mm-dd
// let anotherdate=new Date("01-12-2022")//mm-dd-yy

// console.log(anotherdate)
// console.log(anotherdate.toDateString())
// console.log(anotherdate.toLocaleDateString())
// console.log(anotherdate.toLocaleString())

// let mytimestamp=Date.now()//in millisecond
// console.log(mytimestamp)

// console.log(anotherdate.getTime())

console.log(Date.now())//miliisecond
console.log(Math.floor(Date.now()/1000))//seconds

let newdate= new Date();
console.log(newdate);
console.log(newdate.getDate());
console.log(newdate.getDay());
console.log(newdate.getMonth()+1);//as. start with 0 month
console.log(newdate.getFullYear());


// `${newDate.getDay()} and the time `

newdate.toLocaleString('default',{weekday:"long"})//object define with various parameter
console.log(newdate.toLocaleString())

