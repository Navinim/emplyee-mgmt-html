// Get DOM Elements
const employeeForm = document.getElementById('employeeForm');
const employeeTable = document.getElementById('employeeTable').getElementsByTagName('tbody')[0];
const searchInput = document.getElementById('search');

// Load employees from localStorage
let employees = JSON.parse(localStorage.getItem('employees')) || [];

// Function to display employees
function displayEmployees(list) {
    employeeTable.innerHTML = '';
    list.forEach((emp, index) => {
        const row = employeeTable.insertRow();
        row.innerHTML = `
            <td>${emp.name}</td>
            <td>${emp.email}</td>
            <td>${emp.department}</td>
            <td>${emp.position}</td>
            <td><button class="delete-btn" onclick="deleteEmployee(${index})"><i class="fa fa-trash"></i></button></td>
        `;
    });
}

// Add Employee
employeeForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const department = document.getElementById('department').value.trim();
    const position = document.getElementById('position').value.trim();

    if(!name || !email || !department || !position) {
        alert('Please fill all fields.');
        return;
    }

    const employee = { name, email, department, position };
    employees.push(employee);
    localStorage.setItem('employees', JSON.stringify(employees));

    displayEmployees(employees);
    employeeForm.reset();
});

// Delete Employee
function deleteEmployee(index) {
    if(confirm('Are you sure you want to delete this employee?')) {
        employees.splice(index, 1);
        localStorage.setItem('employees', JSON.stringify(employees));
        displayEmployees(employees);
    }
}

// Search/Filter
searchInput.addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const filtered = employees.filter(emp => 
        emp.name.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query)
    );
    displayEmployees(filtered);
});

// Initial display
displayEmployees(employees);
