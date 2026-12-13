
//FOR LOOP
// for (let index = 0; index < 10; index++) {
//     const element = index;
//     if(element==5)
//     {
//        // console.log("5 is best number");
        
//     }
//     console.log(element);//block scope

// }
//console.log(element);// element is not defined

for (let i = 1; i <=10; i++) {
    //console.log(`outer loop value: ${i}`)
    for (let j = 1; j <=10; j++) {
        //console.log(`inner loop  value ${j} and inner loop${i}`)
        //console.log(i+'*'+j+'='+ i*j);
        
    }
    
}

// let myArray=['apple','grape','litchi']
// console.log(myArray.length);

// for (let index = 0; index < myArray.length; index++) {
//     const element = myArray[index];
//     console.log(element);
    
// }

//keywords
// break and continue
// for (let index = 1; index <=20; index++) {
//     if(index==5){
//         console.log(`Detected 5`)
//         break;
//     }
//     console.log(`Value of i is ${index}`);
//     ;
    
// // }
// for (let index = 1; index <=20; index++) {
//     if(index==5){
//         console.log(`Detected 5`)
//         continue;
//     }
//     console.log(`Value of i is ${index}`);
//     ;
    
// }

//WHILE LOOP
let index=0

while (index<=10) {
    console.log(`value of index is ${index}`)
    index+=2
}


let myarr=['apple','grape','litchi']
let arr=0;
while (arr<myarr.length) {
    console.log(`value of index is ${myarr[arr]}`);
    arr++
}


//do while
let score=5;
do {
    console.log(`Score is ${score}`)
    score++;
} while (score<=10);