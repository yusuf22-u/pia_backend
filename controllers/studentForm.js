import bcrypt from "bcrypt";
import db from "../config/db.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import ExcelJS from "exceljs";

dotenv.config();

// ✅ CREATE student application
export const createStudentform = async (req, res) => {
  const {
    fullName,
    gender,
    dob,
    address,
    sponsorName,
    sponsorAddress,
    sponsorContact,
    course,
    previousSchool,
    level,
    startDate,
    endDate,
    amountPaid,
  } = req.body;

  // Check all required fields
  if (
    !fullName ||
    !gender ||
    !dob ||
    !address ||
    !sponsorName ||
    !sponsorAddress ||
    !sponsorContact ||
    !course ||
    !previousSchool ||
    !level ||
    !startDate ||
    !endDate ||
    !amountPaid
  ) {
    return res.status(400).json({ error: "All fields are required" });
  }

  try {
    const sql = `
      INSERT INTO student_applications
      (full_name, gender, dob, address, sponsor_name, sponsor_address, sponsor_contact,
       course, previous_school, level, start_date, end_date, amount_paid, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      fullName,
      gender,
      dob,
      address,
      sponsorName,
      sponsorAddress,
      sponsorContact,
      course,
      previousSchool,
      level,
      startDate,
      endDate,
      amountPaid,
      "Pending", // default status
    ];

    const [result] = await db.query(sql, values);

    return res
      .status(201)
      .json({
        success: true,
        message: "Application submitted successfully",
        id: result.insertId,
      });
  } catch (error) {
    console.error("Database Error:", error);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

// ✅ GET all students
export const getAllStudents = async (req, res) => {
  try {
    const sql = `SELECT * FROM student_applications ORDER BY id DESC`;
    const [rows] = await db.query(sql);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No student applications found" });
    }

    return res.status(200).json(rows);
  } catch (error) {
    console.error("Database Error:", error);
    return res
      .status(500)
      .json({ error: "Server error while fetching student applications" });
  }
};
export const getStudentById = async (req, res) => {
  const { id } = req.params;

  try {
    const sql = `SELECT * FROM student_applications WHERE id = ?`;
    const [rows] = await db.query(sql, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Student application not found" });
    }

    return res.status(200).json(rows[0]); // Return only one record
  } catch (error) {
    console.error("Database Error:", error);
    return res
      .status(500)
      .json({ error: "Server error while fetching student application" });
  }
};
export const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const sql = `UPDATE student_applications SET status = ? WHERE id = ?`;
    await db.query(sql, [status, id]);

    return res.status(200).json({ success: true, message: "Status updated" });
  } catch (err) {
    console.error("Status update failed:", err);
    return res.status(500).json({ error: "Server error" });
  }
};
// accepted student
export const getAcceptedStudents = async (req, res) => {
  try {
    const sql = `SELECT * FROM student_applications WHERE status = 'Accepted' ORDER BY id DESC`;
    const [rows] = await db.query(sql);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No accepted students found" });
    }

    return res.status(200).json(rows);
  } catch (error) {
    console.error("Database Error:", error);
    return res.status(500).json({ error: "Server error while fetching accepted students" });
  }
};
// excel route


export const exportAcceptedStudentsExcel = async (req, res) => {
  try {
    const sql = `SELECT * FROM student_applications WHERE status = 'Accepted'`;
    const [rows] = await db.query(sql);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No accepted students to export" });
    }

    // Create workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Accepted Students");

    // Columns
    worksheet.columns = [
      { header: "ID", key: "id", width: 10 },
      { header: "Full Name", key: "full_name", width: 30 },
      { header: "Gender", key: "gender", width: 15 },
      { header: "DOB", key: "dob", width: 15 },
      { header: "Address", key: "address", width: 30 },
      { header: "Sponsor Name", key: "sponsor_name", width: 25 },
      { header: "Sponsor Address", key: "sponsor_address", width: 30 },
      { header: "Sponsor Contact", key: "sponsor_contact", width: 20 },
      { header: "Course", key: "course", width: 20 },
      { header: "Previous School", key: "previous_school", width: 25 },
      { header: "Level", key: "level", width: 10 },
      { header: "Start Date", key: "start_date", width: 15 },
      { header: "End Date", key: "end_date", width: 15 },
      { header: "Amount Paid", key: "amount_paid", width: 15 },
    ];

    // Insert Data
    rows.forEach((row) => {
      worksheet.addRow(row);
    });

    // Set response headers for download
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=accepted_students.xlsx"
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Excel Export Error:", error);
    return res.status(500).json({ error: "Error exporting Excel file" });
  }
};
