import { DataSource } from "typeorm"
import { Faculty } from "../models/faculty.js"
import "reflect-metadata"
import dotenv from 'dotenv';
dotenv.config();

export const AppDataSource=new DataSource({
    type:"postgres",
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    database:process.env.DB_NAME,
    username:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    synchronize:true,
    logging:true,
    entities:[Faculty]
})


