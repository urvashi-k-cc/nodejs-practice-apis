import pool from "../config/db.js";

// create student
export const createStudent = async ({
  studentname,
  studentemail,
  course,
  phone,
  address,
}) => {
  console.log(" student Model received:", {
    studentname,
    studentemail,
    course,
    phone,
    address,
  });
  try {
    const result = await pool.query(
      "INSERT INTO studentrecords (studentname, studentemail, course, phone, address) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [studentname, studentemail, course, phone, address]
    );
    console.log("Query result:", result.rows);
    return result.rows[0];
  } catch (error) {
    console.error("Query error:", error);
    throw error;
  }
};

// get all students
export const getallStudents = async () => {
  try {
    const result = await pool.query("SELECT * FROM studentrecords");
    console.log("Query result:", result.rows);
    return result.rows;
  } catch (error) {
    console.log("Query Error:", error);
    throw error;
  }
};

//getstudentbyid
export const getstudentbyid = async (id) => {
  try {
    const result = await pool.query(
      "SELECT * FROM studentrecords WHERE id = $1",
      [id]
    );
    console.log("Query result:", result.rows);
    return result.rows[0];
  } catch (error) {
    console.error("Query error:", error);
    throw error;
  }
};

// delete student by id
export const deleteStudentById = async (id) => {
  try {
    const result = await pool.query(
      "DELETE FROM studentrecords WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0) {
      throw new Error("Student not found");
    }
    console.log("Deleted student>>>>>>>>>>>>>>:", result.rows[0]);
    return result.rows[0];
  } catch (error) {
    console.error("Delete error:", error);
    throw error;
  }
};

// update student by id
export const updateStudentById = async (
  id,
  { studentname, studentemail, course, phone, address }
) => {
  console.log("Update Student Model received:", {
    id,
    studentname,
    studentemail,
    course,
    phone,
    address,
  });
  try {
    const result = await pool.query(
      "UPDATE studentrecords SET studentname = $1, studentemail = $2, course = $3, phone = $4, address = $5 WHERE id = $6 RETURNING *",
      [studentname, studentemail, course, phone, address, id]
    );
    if (result.rows.length === 0) {
      throw new Error("Student not found");
    }
    console.log("Updated student>>>>>>>>>>>>>>:", result.rows[0]);
    return result.rows[0];
  } catch (error) {
    console.error("Update error:", error);
    throw error;
  }
};
