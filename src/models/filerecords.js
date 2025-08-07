import pool from '../config/db.js';

// upload file to the database
export const saveFile= async (file) => {
  try {
    const query = `
      INSERT INTO files (filename, filepath, mimetype, size)
      VALUES ($1, $2, $3, $4)
      RETURNING *;
    `;
    const values = [file.filename, `/uploads/${file.filename}`, file.mimetype, file.size];
    const result = await pool.query(query, values);
    return result.rows[0];
  } catch (error) {
    console.error('Error saving file to database:', error);
    throw error;
  }
};

//fetch all files 
export const getAllFiles = async () => {
  try {
    const result = await pool.query('SELECT * FROM files');
    return result.rows;
  } catch (error) {
    console.error('Error fetching files:', error);
    throw error;
  }
};

//get file by id 
export const getFileById= async(id)=>{
    try {
        const result = await pool.query('SELECT * FROM files WHERE id = $1', [id]);
        if (result.rows.length === 0) {
        throw new Error('File not found');
        }
        return result.rows[0];
    } catch (error) {
        console.error('Error fetching file by ID:', error);
        throw error;
    }
}

// delete file by id
export const deleteFileById = async (id) => {
    try {
        const result = await pool.query('DELETE FROM files WHERE id = $1 RETURNING *', [id]);
        if (result.rows.length === 0) {
        throw new Error('File not found');
        }
        return result.rows[0];
    } catch (error) {
        console.error('Error deleting file by ID:', error);
        throw error;
    }
    }
