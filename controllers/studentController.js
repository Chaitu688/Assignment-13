import { getMySqlPool } from "../connectMySql.js";

const validateStudentData = ({ name, rollno, course, age, email, city }) => {
  if (!name || !rollno || !course || !age || !email || !city) {
    return "All fields are required";
  }

  return null;
};

const getAllStudents = async (req, res) => {
  try {
    const pool = getMySqlPool();
    const [students] = await pool.query("SELECT * FROM students ORDER BY id ASC");
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const pool = getMySqlPool();
    const [students] = await pool.query("SELECT * FROM students WHERE id = ?", [req.params.id]);

    if (!students.length) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json(students[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const addStudent = async (req, res) => {
  try {
    const { name, rollno, course, age, email, city } = req.body;
    const validationError = validateStudentData(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const pool = getMySqlPool();
    const [result] = await pool.query(
      "INSERT INTO students (name, rollno, course, age, email, city) VALUES (?, ?, ?, ?, ?, ?)",
      [name, rollno, course, age, email, city]
    );

    const [students] = await pool.query("SELECT * FROM students WHERE id = ?", [result.insertId]);

    res.status(201).json({
      message: "Student added successfully",
      student: students[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateStudent = async (req, res) => {
  try {
    const { name, rollno, course, age, email, city } = req.body;
    const validationError = validateStudentData(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const pool = getMySqlPool();
    const [result] = await pool.query(
      "UPDATE students SET name = ?, rollno = ?, course = ?, age = ?, email = ?, city = ? WHERE id = ?",
      [name, rollno, course, age, email, city, req.params.id]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Student not found" });
    }

    const [students] = await pool.query("SELECT * FROM students WHERE id = ?", [req.params.id]);

    res.json({
      message: "Student updated successfully",
      student: students[0]
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const pool = getMySqlPool();
    const [result] = await pool.query("DELETE FROM students WHERE id = ?", [req.params.id]);

    if (!result.affectedRows) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export { getAllStudents, getStudentById, addStudent, updateStudent, deleteStudent };
