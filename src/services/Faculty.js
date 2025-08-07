import { AppDataSource } from "../config/datasource.js";
import { Faculty } from "../models/faculty.js";

const facultyrepository = AppDataSource.getRepository(Faculty);

export const createFacultyService = async (body) => {
  try {
    const newFaculty = facultyrepository.create(body);
    const savedFaculty = await facultyrepository.save(newFaculty);
    return savedFaculty;
  } catch (error) {
    console.error("Error while creating new faculty in service:", error);
    throw new Error("Failed to create faculty");
  }
};

export const listingAllFacultyService = async () => {
  try {
    return await facultyrepository.find();
  } catch (error) {
    console.error("Error while listing faculty in service:", error);
    throw new Error("Failed while listing faculty");
  }
};

export const getFacultyByIdServices = async (id) => {
  try {
    return await facultyrepository.findOneBy({ id });
  } catch (error) {
    console.error("Error while getting faculty by Id in service:", error);
    throw new Error("Failed by getting faculty by id");
  }
};

export const deleteFacultyByIdServices = async (id) => {
  try {
    // Fetch the faculty before deletion
    const faculty = await facultyrepository.findOne({ where: { id } });
    if (!faculty) {
      return null; // Return null if faculty not found
    }

    // Delete the faculty
    const result = await facultyrepository.delete({ id });
    if (result.affected === 0) {
      throw new Error("Failed to delete faculty");
    }

    console.log("faculty>>>>>>>>>>>>>>>>>>",faculty)

    return faculty;
  } catch (error) {
    console.error("Error while deleting faculty by ID in service:", error);
    throw new Error("Failed to delete faculty");
  }
};

export const updateFacultyServices = async (id, data) => {
  try {
    await facultyrepository.update({ id }, data);
    return await facultyrepository.findOneBy({ id });
  } catch (error) {
    console.error("error in service", error);
    throw new Error("Failed at update services");
  }
};

