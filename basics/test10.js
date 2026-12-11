//object declared using constructor 
const tinderUser= new Object()//singleton object
console.log(tinderUser);//empty object


const tinderUser2= {}//non singleton object
console.log(tinderUser2);//empty object


tinderUser.id="123abs"
tinderUser.name="Sammy"
tinderUser.isloggedin=false
// console.log(tinderUser)// id: '123abs', name: 'Sammy', isloggedin: false }

const regularUser={
    email:"akansha@gmail.com",
    fullname:{
        userfullname:{
            firstname:"akansha",
            lastname:"kukshal"
        }
    }
}
console.log(regularUser.fullname);
console.log(regularUser.fullname.userfullname);
console.log(regularUser.fullname.userfullname.lastname)
// console.log(regularUser.fullname?.userfullname.lastname)//? optional chaning : does the protection in the case if full name is does not exist

//object combining
const object1={1:"a",2:"b"}
const object2={3:"a",4:"b"}
const object4={5:"a",6:"b"}
const object5={3:"a",4:"b"}

const object3={object1,object2};
console.log(object3)//{ object1: { '1': 'a', '2': 'b' }, object2: { '3': 'a', '4': 'b' } }

const obj3=Object.assign({}/*target*/,object1,object2,object4,object5/*scorces*/)
//Copy the values of all of the enumerable own properties from one or more source objects to a target object. Returns the target object.
//otherwise source would be onject1 in this case and the value of object 1 and obj3 would be same as the source are stored in the targeted object 1
console.log(obj3)//{ '1': 'a', '2': 'b', '3': 'a', '4': 'b' }

const objnew={...object1,...object2}
console.log(objnew)

/************************************ */
const users=[
    {
        id:1,
        email:"h@gmail.com"
    },
    {
        id:2,
        email:"g@gmail.com"
    },
    {
        id:3,
        email:"i@gmail.com"
    },
]
console.log(users[1].email)

console.log(tinderUser);
console.log(Object.keys(tinderUser));//datatype:array
console.log(Object.values(tinderUser));//datatype:array
console.log(Object.entries(tinderUser));//datatype:array array inside array

console.log(tinderUser.hasOwnProperty('isLoggedIn'));//to check whether a property exists or not
console.log(tinderUser.hasOwnProperty('name'));//to check whether a property exists or not

