console.log("02">1);//auto convert to number
// should be avoided
console.log(null>0);
console.log(null==0);
console.log(null<0);
console.log(null>=0);//true :  why? The reason is that an equality check == and comparisons <><=>= works
                    //  differently comparisons convert a null to a number treating it as a 0  so it is true and other false as above

console.log(undefined==0)//false for all
console.log(undefined>0)
console.log(undefined<0)
console.log(undefined<=0)

//=== stict check: chek number and datatype strictly
console.log("02"===1)