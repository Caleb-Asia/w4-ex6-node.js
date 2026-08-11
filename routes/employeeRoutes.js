import { Router } from 'express';
import {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  deleteEmployeeById,
  deleteAllEmployees,
  getEmployeesInSouthAfrica,
} from '../controllers/employeeController.js';

const router = Router();


// BONUS: GET /employees/south-africa
router.get('/south-africa', getEmployeesInSouthAfrica);

// GET /employees
router.get('/', getAllEmployees);

// GET /employees/:id
router.get('/:id', getEmployeeById);

// POST /employees
router.post('/', createEmployee);

//DELETE /employees  (delete ALL - listed before /:id for clarity)
router.delete('/', deleteAllEmployees);

// DELETE /employees/:id
router.delete('/:id', deleteEmployeeById);

export default router;