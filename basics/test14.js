/***************scope*******/
// let a = 10;
// const b = 20;
// var c = 30;

// console.log(a)
// console.log(b)
// console.log(c)


//2)

// var c=300;

// if (true) {
//     let a = 10;
//     const b = 20;
//     var c = 30;
// }
// // console.log(a)//a is not defined
// // console.log(b)//b is not defined
// console.log(c)//30

// let a=300;
// if(true){
//     let a=10;
//     const b=20;
//     console.log("Inner:",a)
// }
// console.log(a)

//nested scope
function one(){
    const username="mansi"
    function two()
    {
        const website="instagram";
        console.log(username);
        
    }
    //console.log(website);//line by line execution  Referenceerror: website is not defined
    two()
}
//one()

if(true){
    const username="mansi"
    if(username==="mansi")
    {
        const website=" youtube"
        //console.log(username+ website)//mansi youtube
    }
    //console.log(website);//website is not defined
}
//console.log(username)//username is not defined

///++++++++++++++intereseting++++++++++++++++++
console.log(addone(5))
function addone(num)//basic function
{
    return num+1
}//decalration only

//console.log(addTwo(5))// Cannot access 'addTwo' before initialization
const addTwo=function(num)//function also but also called expression
{
    return num+2
}//declared and kept inside a variable
console.log(addTwo(5))