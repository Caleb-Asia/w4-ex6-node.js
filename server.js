import 'dotenv/config';
import express from 'express';
import employeeRoutes from './routes/employeeRoutes.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/employees', employeeRoutes);

app.get('/', (req, res) => {
  res.send("Welcome to pick n steals API");
});

app.listen(PORT, () => {
  console.log(`This API is running on http://localhost:${PORT}`);
});
