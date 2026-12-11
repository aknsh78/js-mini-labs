//destructuring 

const course={
    coursename : "dsa",
    price: "899",
    courseinstructor:"hitesh"

}
// console.log(course.courseinstructor)

const {courseinstructor: instructor}=course
console.log(instructor);//another way


//react portion
// const navbar=( {company}/*props.company  destructing only*/)=>{
    
// }
// navbar(company="amazon")

//api

//json from backend
// {
//     "name":"akansha",
//     "coursename":"js",
//     "price":"free"
// }

// [
//     {},
//     {},
//     {}
// ]


