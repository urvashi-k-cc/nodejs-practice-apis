import {
  getAllFiles,
  saveFile,
  getFileById,
  deleteFileById,
} from "../models/filerecords.js";

export const handleFileUpload = async (file) => {
  try {
    const files = await saveFile(file);
    return files;
  } catch (error) {
    console.error("Service Error:", error);
    throw error;
  }
};

export const fetchAllFiles = async () => {
  try {
    const files = await getAllFiles();
    return files;
  } catch (error) {
    console.error("Service Error:", error);
    throw error;
  }
};

export const fetchFileById = async (id) => {
  try {
    const file = await getFileById(id);
    return file;
  } catch (error) {
    console.error("Service Error:", error);
    throw error;
  }
};

export const deleteFileByIdService = async (id) => {
  try {
    const file = await deleteFileById(id);
    return file;
  } catch (error) {
    console.error("Service Error:", error);
  }
};
