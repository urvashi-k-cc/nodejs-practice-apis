import {
  createStudent,
  getallStudents,
  getstudentbyid,
  deleteStudentById,
  updateStudentById,
  
} from "../models/studentrecords.js";
import { studentSchema } from "../validation/studentschema.js";

//create student
export const createStudentService = async (body) => {
  console.log("Create Student Service received:", body);

  const { error, value } = studentSchema.validate(body);
  if (error) {
    throw new Error(`Validation error: ${error.details[0].message}`);
  }
  
  const { studentname, studentemail, course, phone, address } = value;
  const student = await createStudent({
    studentname,
    studentemail,
    course,
    phone,
    address,
  });
  return student;
};

//get all students
export const getAllStudentService = async () => {
  try {
    const students = await getallStudents();
    return students;
  } catch (error) {
    console.error("Service Error:", error);
    throw error;
  }
};

//get student by id
export const getStudentById = async (id) => {
  try {
    const student = await getstudentbyid(id);
    return student;
  } catch (error) {
    console.error("Service Error:", error);
    throw error;
  }
};

// delete student by id
export const deleteStudentByIdService= async (id) => {
     try {
    const student = await deleteStudentById (id);
    return student;
  } catch (error) {
    console.error("Service Error:", error);
    throw error;
  }
};


//updatestudent by id
export const updateStudentByIdService = async (id, body) => {
  console.log("Update Student Service received:", body);

  const { error, value } = studentSchema.validate(body);
  if (error) {
    throw new Error(`Validation error: ${error.details[0].message}`);
  }

  const { studentname, studentemail, course, phone, address } = value;
  const updatedStudent = await updateStudentById(id, {
    studentname,
    studentemail,
    course,
    phone,
    address,
  });
  return updatedStudent;
}

