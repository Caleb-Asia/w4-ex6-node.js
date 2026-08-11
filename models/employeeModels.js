
import pool from '../config/database.js';


// Get all employees
export async function getAllEmployees() {
  const [rows] = await pool.query('SELECT * FROM employees');
  return rows;
}

// Get a single employee by primary key
export async function getEmployeeById(id) {
  const [rows] = await pool.query(
    'SELECT * FROM employees WHERE employee_id = ?',
    [id]
  );
  return rows[0]; 
}

// Insert a new employee
export async function createEmployee(employee) {
  const { first_name, last_name, email, phone_number, salary, department_id } = employee;
  const [result] = await pool.query(
    `INSERT INTO employees (first_name, last_name, email, phone_number, salary, department_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [first_name, last_name, email, phone_number, salary, department_id]
  );
  return result.insertId;
}

// Delete a single employee by primary key
export async function deleteEmployeeById(id) {
  const [result] = await pool.query(
    'DELETE FROM employees WHERE employee_id = ?',
    [id]
  );
  return result.affectedRows;
}

// Delete ALL employees
export async function deleteAllEmployees() {
  const [result] = await pool.query('DELETE FROM employees');
  return result.affectedRows;
}

//employees whose department is located in South Africa
export async function getEmployeesInSouthAfrica() {
  const [rows] = await pool.query(
    `SELECT employees.* 
    FROM employees 
    JOIN departments ON employees.department_id = departments.department_id
    WHERE departments.location = "South Africa"`
  );
  return rows;
}