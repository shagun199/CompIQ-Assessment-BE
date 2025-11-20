import Payroll from "../models/Payroll.js";
import { isValidNumber } from "../utils/helper.js";

// Create
export const createPayroll = async (req, res) => {
  const { employee_id, name, department, salary, bonus, deductions } = req.body;

  // Validation
  if (!employee_id || !name || !department) {
    return res
      .status(400)
      .json({ error: "Employee ID, name, and department are required" });
  }
  if (!isValidNumber(salary) || salary < 0) {
    return res
      .status(400)
      .json({ error: "Salary must be a non-negative number" });
  }
  if (!isValidNumber(bonus) || bonus < 0) {
    return res
      .status(400)
      .json({ error: "Bonus must be a non-negative number" });
  }
  if (!isValidNumber(deductions) || deductions < 0) {
    return res
      .status(400)
      .json({ error: "Deductions must be a non-negative number" });
  }

  try {
    // Check if employee_id already exists
    // const existingEmployee = await Payroll.findOne({ employee_id });
    // if (existingEmployee) {
    //   return res.status(400).json({ error: "Employee ID already exists" });
    // }

    const data = await Payroll.create(req.body);
    res.status(201).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all
export const getPayrolls = async (req, res) => {
  try {
    const data = await Payroll.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update
export const updatePayroll = async (req, res) => {
  const { employee_id, salary, bonus, deductions } = req.body;

  // Optional validations
  if (salary !== undefined && (!isValidNumber(salary) || salary < 0)) {
    return res
      .status(400)
      .json({ error: "Salary must be a non-negative number" });
  }
  if (bonus !== undefined && (!isValidNumber(bonus) || bonus < 0)) {
    return res
      .status(400)
      .json({ error: "Bonus must be a non-negative number" });
  }
  if (
    deductions !== undefined &&
    (!isValidNumber(deductions) || deductions < 0)
  ) {
    return res
      .status(400)
      .json({ error: "Deductions must be a non-negative number" });
  }

  try {
    // Check if employee_id is being updated and if it already exists in another record
    // if (employee_id) {
    //   const existingEmployee = await Payroll.findOne({ employee_id });
    //   if (
    //     existingEmployee &&
    //     existingEmployee._id.toString() !== req.params.id
    //   ) {
    //     return res
    //       .status(400)
    //       .json({ error: "Employee ID already exists for another record" });
    //   }
    // }

    const data = await Payroll.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!data)
      return res.status(404).json({ error: "Payroll record not found" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete
export const deletePayroll = async (req, res) => {
  try {
    const deleted = await Payroll.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ error: "Payroll record not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Net pay calculation
export const calcNetPay = async (req, res) => {
  const { salary, bonus, taxPercent, ssPercent, deductions } = req.body;

  // Validations
  if (!isValidNumber(salary) || salary < 0)
    return res.status(400).json({ error: "Invalid salary" });
  if (!isValidNumber(bonus) || bonus < 0)
    return res.status(400).json({ error: "Invalid bonus" });
  if (!isValidNumber(taxPercent) || taxPercent < 0 || taxPercent > 100)
    return res.status(400).json({ error: "Invalid tax percent" });
  if (!isValidNumber(ssPercent) || ssPercent < 0 || ssPercent > 100)
    return res.status(400).json({ error: "Invalid social security percent" });
  if (!isValidNumber(deductions) || deductions < 0)
    return res.status(400).json({ error: "Invalid deductions" });

  const gross = salary + bonus;
  const tax = (gross * taxPercent) / 100;
  const social = (gross * ssPercent) / 100;
  const net = gross - tax - social - deductions;

  res.json({ gross, tax, social, deductions, net });
};

// Detect Anomaly
export const detectAnomalies = async (req, res) => {
  try {
    const payrolls = await Payroll.find();

    const anomalies = payrolls.filter((p) => {
      const gross = p.salary + p.bonus;

      // Use default tax and social security percentages
      const taxPercent = 10; // default 10%
      const ssPercent = 5; // default 5%

      const tax = (gross * taxPercent) / 100;
      const social = (gross * ssPercent) / 100;
      const net = gross - tax - social - p.deductions;

      // Rule 1: deductions too high
      if (p.deductions > gross * 0.5) return true;

      // Rule 2: net pay negative
      if (net < 0) return true;

      // Rule 3: salary unusually high or low (compare to department avg)
      const deptPayrolls = payrolls.filter(
        (x) => x.department === p.department
      );
      const avgSalary =
        deptPayrolls.reduce((sum, x) => sum + x.salary, 0) /
        deptPayrolls.length;
      if (p.salary < avgSalary * 0.5 || p.salary > avgSalary * 2) return true;

      // Rule 4: bonus unusually high
      if (p.bonus > p.salary * 0.5) return true;

      return false; // no anomaly
    });

    res.json({ anomalies });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
