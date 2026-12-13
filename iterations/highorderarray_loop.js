//FOR OF Loop
//["","",""]
//[{},{},{}]

// const arr=[1,2,3,4,5]
// for (const num of arr) {
//     console.log(num)
// }

// const greetings="Hello world!"
// for (const greet of greetings) {
//     console.log(`each char is ${greet}`)
// }

//Maps
// const map=new Map()
// map.set('IN',"India")
// map.set('FR',"France")
// map.set('IN',"India")
// console.log(map);// { 'IN' => 'India', 'FR' => 'France' }

// for (const key of map) {
//     console.log(key);//[ 'IN', 'India' ] [ 'FR', 'France' ]
// }

// for (const [key,value] of map) {
//     console.log(key,':',value);//[ 'IN', 'India' ] [ 'FR', 'France' ]
// }

//object
// const myobj={
//     game1:'NFS',
//     game2:'GTA'
// }

// for (const [key,value] of myobj) {
//     console.log(key,':',value);//myobj is not iterable
// }


//FOR IN
// const myoj={
//     js:'javascript',
//     cpp:'c++',
//     rb:'ruby'
// }
// for (const key in myoj) {
//     //console.log(`${key} : ${myoj[key]}`);
// }

// const prg=["js","cpp","python"]
// for (const key in prg) {

//     console.log(`${key} : ${prg[key]}`)
// }
//Maps
// const map=new Map()
// map.set('IN',"India")
// map.set('FR',"France")
// map.set('IN',"India")
// console.log(map);

// for (const key in map) {
//     console.log(key)
//     //console.log(`${key} : ${map[key]}`)
// }


//FOR EACH LOOP
// //1
const prg=["js","cpp","python"]

// prg.forEach( function (item) { 
//     console.log(item);
// })

//2
//prg.forEach((val)=>{ console.log(val)});//using arrow function

//3
// function printme(item)
// {
//     console.log(item);
// }
// prg.forEach(printme)

// prg.forEach((item,index,arr)=>{
//     console.log(item,index,arr)
// })

//[{},{}]*************imp**********************
const mycoding=[
    {
        lang:"javascript",
        langfile:"js"
    },
    {
        lang:"java",
        langfile:"java"
    },
    {
        lang:"c++",
        langfile:"cpp"
    },
]

mycoding.forEach((item)=>{
    console.log(item.langfile);//property
    
})
