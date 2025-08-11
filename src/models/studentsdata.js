import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// Create user model
export const createUser = async ({ name, email, password, role }) => {
  console.log("Model received:", { name, email, password, role });
  try {
    const userRole = role && ['student', 'faculty', 'admin'].includes(role) ? role : 'student';
    const result = await pool.query(
      "INSERT INTO studentsdata (name, email, password,role) VALUES ($1, $2, $3,$4) RETURNING *",
      [name, email, password, userRole]
    );
    
    console.log("Query result:", result.rows);
    return result.rows[0];
  } catch (error) {
    console.error("Query error:", error);
    throw error;
  }
};

export const findAdminUser = async () => {
  const result = await pool.query(
    "SELECT * FROM studentsdata WHERE role = 'admin' LIMIT 1"
  );
  return result.rows[0];
};

// find user by email
export const findUserByEmail = async (email) => {
  const result = await pool.query(
    "SELECT * FROM studentsdata WHERE email = $1",
    [email]
  );
  return result.rows[0];
};

// Login user model
export const loginUser = async ({ email, password }) => {
  console.log("model login receive:", { email, password });

  try {
    const result = await pool.query(
      "SELECT * FROM studentsdata WHERE email = $1",
      [email]
    );

    const user = result.rows[0];

    if (!user) {
      throw new Error("User not found");
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new Error("Incorrect password");
    }
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      // console.log("user>>>>>>>>>>>>>>>>>>>>>>>>>>", process.env.JWT_SECRET),
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return { user, token };
  } catch (error) {
    console.error("Query error:", error);
    throw error;
  }
};
