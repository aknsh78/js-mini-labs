//DOM
const employee=[
    { empid:"1001",name:"Raj",email:"raj27@gmail.com"},
    { empid:"1002",name:"af ",email:"af7@gmail.com"},
    { empid:"1003",name:"sasbv",email:"raj27@gmail.com"},
    { empid:"1004",name:"svsav",email:"raj27@gmail.com"},
]
let data="";
for(e of employee)
{
    data+="<tr><td>"+e.empid+"</td><td>"+e.name+"</td><td>"+e.email+"</td></tr>"
}
console.log(data)
document.getElementById("myTable").innerHTML = data;

function buttonClick()
{
    alert("changing background color to red");
}
document.getElementById("b1").innerText="Clicked";
document.body.style.backgroundColor="Blue"