import * as userModel from '../models/studentsdata.js';
import { userSchema, loginSchema } from '../validation/userschema.js';
import bcrypt from 'bcryptjs';
import { findAdminUser } from '../models/studentsdata.js';


// services
export const createUserService = async (req, res) => {
  try {
    const { name, email, password, role, adminPassword } = req.body;

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    let assignedRole = 'student';

    if (role === 'faculty') {
      if (!adminPassword) {
        return res.status(400).json({ message: "Admin password required to create faculty user" });
      }

      const adminUser = await findAdminUser();
      if (!adminUser) {
        return res.status(500).json({ message: "Admin user not found" });
      }

      const isAdminPasswordValid = await bcrypt.compare(adminPassword, adminUser.password);
      if (!isAdminPasswordValid) {
        return res.status(403).json({ message: "Invalid admin password" });
      }

      assignedRole = 'faculty';
    }

    // Hash user's password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await createUser({
      name,
      email,
      password: hashedPassword,
      role: assignedRole,
    });

    return res.status(201).json({ message: `${assignedRole} signup successful`, user: newUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};



// sign in user service
export const signinUserService = async (body) => {
  console.log('signin service received :', body);

  const { error, value } = loginSchema.validate(body);
  if (error) {
    throw new Error(`Validation error: ${error.details[0].message}`);
  }
  const { email, password } = value; 
  const { user, token } = await userModel.loginUser({ email, password });
  return { user,token};
}
