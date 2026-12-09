//STRINGS
const name="mansi"
const repocount=50
console.log(name+repocount+" Value")//concatenation
console.log(`Hello my name is ${name} and my name is ${repocount}`)

const gamename=new String('hitesh-hc-com') //can run i  console to check the different prototype
console.log(gamename) 
console.log(gamename[0])
console.log(typeof gamename)
console.log(gamename.__proto__)

// SOME PROTOYPE
// console.log(gamename.length)
// console.log(gamename.toLowerCase())
// console.log(gamename.toUpperCase())
// console.log(gamename.indexOf('h'))
// console.log(gamename.charAt(3))
console.log(gamename.indexOf('t'))

const newString=gamename.substring(0,4)//does not obey negative value
console.log(newString);

const anotherstring=gamename.slice(-8,4)//negative value can be used
console.log(anotherstring)

const newstring="    mansi   kukshal     "
console.log(newstring);
console.log(newstring.trim());//white space and endline remove starting and end spaces

const url="https://hitesh.com/akansha%20kukshal"
console.log(url.replace('%20','-'))
console.log(url.includes('akansh'));

console.log(gamename.split('-'))//string split on the basis of split return array form
