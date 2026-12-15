let employees = [];

function addEmployee(event) {
    event.preventDefault();//prevent webpage from reloading
    let empid = document.getElementById("empid").value;
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let qualification = document.getElementById("qualification").value;


    let employee = {
        empid: empid,
        name: name,
        email: email,
        qualification: qualification
    };

    employees.push(employee);
    displayEmployee();

    document.getElementById("employeeForm").reset();
}

function displayEmployee() {
    let records = document.getElementById("records");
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
        row.insertCell().appendChild(button);
    }

}
function deleteEmployee(index) {
    employees.splice(index,1);
    displayEmployee()
}
