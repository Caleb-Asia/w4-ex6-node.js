import {
  getAllEmployees as getAllEmployeesModel,
  getEmployeeById as getEmployeeByIdModel,
  createEmployee as createEmployeeModel,
  deleteEmployeeById as deleteEmployeeByIdModel,
  deleteAllEmployees as deleteAllEmployeesModel,
  getEmployeesInSouthAfrica as getEmployeesInSouthAfricaModel,
} from '../models/employeeModels.js';

// a. GET /employees
export async function getAllEmployees(req, res) {
  try {
    const employees = await getAllEmployeesModel();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error:"Something went wrong with the server"});
  }
}

//  GET /employees/:id
export async function getEmployeeById(req, res) {
  try {
    const employee = await getEmployeeByIdModel(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error:"Something went wrong with the server" });
  }
}

// POST /employees
export async function createEmployee(req, res) {
  try {
    const newId = await createEmployeeModel(req.body);
    res.status(201).json({ message: 'Employee created', employee_id: newId });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong with the server" });
  }
}

// DELETE /employees/:id
export async function deleteEmployeeById(req, res) {
  try {
    const affectedRows = await deleteEmployeeByIdModel(req.params.id);
    if (affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }
    res.json({ message: 'Employee deleted' });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong with the server" });
  }
}

// DELETE /employees
export async function deleteAllEmployees(req, res) {
  try {
    const affectedRows = await deleteAllEmployeesModel();
    res.json({ message: `Deleted ${affectedRows} employees` });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong with the server" });
  }
}

// GET /employees/south-africa
export async function getEmployeesInSouthAfrica(req, res) {
  try {
    const employees = await getEmployeesInSouthAfricaModel();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: "Something went wrong with the server" });
  }
}