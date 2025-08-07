import messages from "../constants/messages.js";
import {
  handleFileUpload,
  fetchAllFiles,
  fetchFileById,
  deleteFileByIdService,
} from "../services/FileServices.js";

export const uploadFile = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res
        .status(400)
        .json({ success: false, message: messages.FILE_NOT_UPLOADED });
    }

    const savedFile = await handleFileUpload(file);
    res.status(201).json({
      success: true,
      message: messages.FILE_UPLOADED,
      data: savedFile,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res
      .status(500)
      .json({ success: false, message: messages.FILE_UPLOAD_FAILED });
  }
};

export const getFiles = async (req, res) => {
  try {
    const files = await fetchAllFiles();
    res
      .status(200)
      .json({ success: true, message: messages.FILE_FETCHED, data: files });
  } catch (error) {
    console.error("Fetch error:", error);
    res
      .status(500)
      .json({ success: false, message: messages.FILE_FETCH_FAILED });
  }
};

export const getFileById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: messages.FILE_ID_NOT_FOUND });
    }

    const file = await fetchFileById(id);
    if (!file) {
      return res
        .status(404)
        .json({ success: false, message: messages.FILE_NOT_FOUND });
    }

    res
      .status(200)
      .json({ success: true, message: messages.FILE_FETCHED, data: file });
  } catch (error) {
    console.error("Fetch by ID error:", error);
    res
      .status(500)
      .json({ success: false, message: messages.FILE_FETCH_FAILED });
  }
};

export const deleteFileById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res
        .status(400)
        .json({ success: false, message: messages.FILE_ID_NOT_FOUND });
    }

    const file = await deleteFileByIdService(id);
    if (!file) {
      return res
        .status(404)
        .json({ success: false, message: messages.FILE_NOT_FOUND });
    }

    res
      .status(200)
      .json({ success: true, message: messages.FILE_DELETED, data: file });
  } catch (error) {
    console.error("Delete by Id errror:", error);
    res
      .status(500)
      .json({ success: false, message: messages.FILE_DELETED_FAILED });
  }
};
