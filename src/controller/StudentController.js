import messages from "../constants/messages.js";
import {
  createStudentService,
  getAllStudentService,
  getStudentById,
  deleteStudentByIdService,
  updateStudentByIdService,
} from "../services/StudentServices.js";

//create student
export const createStudent = async (req, res, next) => {
  try {
    const student = await createStudentService(req.body);
    res.status(201).json({
      success: messages.STUDENT_CREATED,
      data: student,
    });
  } catch (error) {
    next(error);
  }
};

// get all students
export const getAllstudents = async (req, res, next) => {
  try {
    const students = await getAllStudentService();
    console.log("Response data:", students);
    res.status(200).json({
      success: messages.STUDENT_FETCHED,
      data: students,
    });
  } catch (error) {
    next(error);
  }
};

//get student by id
export const getstudentbyId = async (req, res, next) => {
  try {
    if (!req.params || !req.params.id) {
      return res
        .status(400)
        .json({ success: false, message: messages.STUDENT_ID_NOT_FOUND });
    }
    const { id } = req.params;
    const student = await getStudentById(id);
    res.status(200).json({
      success: messages.STUDENT_FETCHED,
      data: student,
    });
  } catch (error) {
    console.error("Controller Error:", error);
    if (error.message === "Student not found") {
      return res.status(404).json({ success: false, message: error.message });
    }
    next(error);
  }
};

//get student by id
export const deletestudentbyId = async (req, res, next) => {
  try {
    if (!req.params || !req.params.id) {
      return res.status(400).json(messages.STUDENT_ID_NOT_FOUND);
    }
    const { id } = req.params;
    const student = await deleteStudentByIdService(id);
    res.status(200).json({
      success: messages.STUDENT_DELETED,
      data: student,
    });
  } catch (error) {
    console.error("Controller Error:", error);
    next(error);
  }
};

export const updatestudentbyId = async (req, res, next) => {
  try {
    if (!req.params || !req.params.id) {
      return res.status(400).json(messages.STUDENT_ID_NOT_FOUND);
    }
    const { id } = req.params;
    const student = await updateStudentByIdService(id, req.body);
    res.status(200).json({
      success: messages.FACULTY_UPDATED,
      data: student,
    });
  } catch (error) {
    console.error("Controller Error:", error);
    next(error);
  }
};
