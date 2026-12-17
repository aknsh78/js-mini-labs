// Retrieve saved employees from localStorage
// If no data exists, create an empty array
let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editIndex=-1;
function addEmployee(event) {
    event.preventDefault();//prevent webpage from reloading
    let empid = document.getElementById("empid").value;
    
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let qualification = document.getElementById("qualification").value;
    for(let i=0;i<employees.length;i++)
    {
        if(empid==employees[i].empid && i!==editIndex){
            alert("Employee Id already exists");
            return false;
        }
    }

    let employee = {
        empid: empid,
        name: name,
        email: email,
        qualification: qualification
    };
    //add a new employee
    if(editIndex===-1)
    {
        employees.push(employee);
    }
    //update an existing employee
    else{
        employees[editIndex]=employee;
        editIndex=-1;
    }
     // Save updated array in localStorage
    localStorage.setItem("employees", JSON.stringify(employees));
    displayEmployee();

    document.getElementById("employeeForm").reset();
}

function displayEmployee() {
    let records = document.getElementById("records");
    // Clear previous rows to prevent duplicate display
    records.innerHTML = "";

    for (let i = 0; i < employees.length; i++) {
        let row = records.insertRow();
        row.insertCell().textContent = employees[i].empid;
        row.insertCell().textContent = employees[i].name;
        row.insertCell().textContent = employees[i].email;
        row.insertCell().textContent = employees[i].qualification;

        let button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = function () {
            deleteEmployee(i);
        }
        let action =row.insertCell()
        action.appendChild(button);
         let editbutton=document.createElement("button");
         editbutton.textContent="Edit";
         editbutton.onclick=function()
         {
            editEmployee(i);
         }
         action.appendChild(editbutton)

    }

}
function deleteEmployee(index) {
    employees.splice(index,1);
    // Cancel editing mode
    editindex==-1;
    // Save updated array in localStorage
    localStorage.setItem("employees", JSON.stringify(employees));
    displayEmployee()
}

function editEmployee(index)
{
    editIndex=index;
    document.getElementById("empid").value=employees[index].empid;
     document.getElementById("name").value = employees[index].name;
    document.getElementById("email").value = employees[index].email;
    document.getElementById("qualification").value = employees[index].qualification;
}