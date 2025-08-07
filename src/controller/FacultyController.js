import messages from "../constants/messages.js";
import {
  createFacultyService,
  listingAllFacultyService,
  getFacultyByIdServices,
  deleteFacultyByIdServices,
  updateFacultyServices,
} from "../services/Faculty.js";

export const createFacultyController = async (req, res) => {
  try {
    const newFaculty = await createFacultyService(req.body);
    return res
      .status(201)
      .json({ message: messages.FACULTY_CREATED, data: newFaculty });
  } catch (error) {
    console.error("Error while creating new faculty:", error);
    return res.status(500).json({ messages: messages.INTERNAL_SERVER_ERROR });
  }
};

export const listingAllFacultyController = async (req, res) => {
  try {
    const allfaculties = await listingAllFacultyService();
    return res
      .status(200)
      .json({ messages: messages.FACULTY_ALL_FETCHED, data: allfaculties });
  } catch (error) {
    console.error("Error while showing all the faculties:", error);
    return res.status(500).json({ messages: messages.INTERNAL_SERVER_ERROR });
  }
};

export const getfacultyByIdController = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("Received ID:", id);

    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: messages.FACULTY_ID_NOT_FOUND });
    }

    const faculty = await getFacultyByIdServices(id);

    return res.status(200).json({
      success: messages.FACULTY_ALL_FETCHED,
      data: faculty,
    });
  } catch (error) {
    console.error("Error while getting faculty by id", error);
    return res.status(500).json({ message: messages.INTERNAL_SERVER_ERROR });
  }
};

export const deleteFacultyByIdController = async (req, res) => {
  try {
    if (!req.params?.id) {
      return res.status(400).json({ error: "Faculty ID is required" });
    }

    const { id } = req.params;
    const faculty = await deleteFacultyByIdServices(id);

    if (!faculty) {
      return res.status(404).json({ error: "Faculty not found" });
    }

    return res.status(200).json({
      message: "Faculty deleted successfully",
      data: faculty,
    });
  } catch (error) {
    console.error("Controller Error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

export const updateFacultyController = async (req, res, next) => {
  try {
    if (!req.params || !req.params.id) {
      return res.status(400).json(messages.FACULTY_ID_NOT_FOUND);
    }
    const { id } = req.params;
    const student = await updateFacultyServices(id, req.body);
    res.status(200).json({
      success: messages.STUDENT_UPDATED,
      data: student,
    });
  } catch (error) {
    console.error("Controller Error:", error);
    next(error);
  }
};
