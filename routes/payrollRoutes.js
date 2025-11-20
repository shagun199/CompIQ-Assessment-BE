import express from "express";
import {
  createPayroll,
  getPayrolls,
  updatePayroll,
  deletePayroll,
  calcNetPay,
  detectAnomalies,
} from "../controllers/payrollController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", auth(["admin"]), createPayroll);
router.get("/", auth(["admin", "employee"]), getPayrolls);
router.put("/:id", auth(["admin"]), updatePayroll);
router.delete("/:id", auth(["admin"]), deletePayroll);
router.post("/netpay", auth(["admin", "employee"]), calcNetPay);
router.get("/anomalies", auth(["admin"]), detectAnomalies);

export default router;
