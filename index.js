import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import payrollRoutes from "./routes/payrollRoutes.js";

dotenv.config();

connectDB();

const app = express();
app.use(cors())
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use('/api/payroll', payrollRoutes);

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
