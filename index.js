import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
import userAuthRoutes from "./src/routes/userAuth.js";
import studentRoutes from "./src/routes/studentRoute.js";
import fileRoutes from "./src/routes/fileRoute.js";
import mailRoutes from "./src/routes/mailRoute.js";
import pool from "./src/config/db.js";
import swaggerSpec from "./src/swagger/swagger.js";
import swaggerUi from "swagger-ui-express";
import facultyRoutes from "./src/routes/facultyRoute.js";
import { AppDataSource } from "./src/config/datasource.js";
import { errorHandler } from "./src/middlewares/errorhandler.js";
errorHandler

app.use(express.json());
app.use(cors());
app.use(errorHandler)

// Debug Swagger spec to verify routes
console.log(
  "Swagger Specc>>>>>>>>>>>>>>>>>>:",
  JSON.stringify(swaggerSpec, null, 2)
);

app.use(express.urlencoded({ extended: true }));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("./routes/userAuthRoutes", userAuthRoutes);
app.use("./routes/studentRoutes", studentRoutes);
app.use("./routes/filesRoutes", fileRoutes);
app.use("./routes/mailRoutes", mailRoutes);
app.use("./routes/facultyRoutes", facultyRoutes);

app.use("/api/auth", userAuthRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/file", fileRoutes);
app.use("/api/mail", mailRoutes);
app.use("/api/faculty", facultyRoutes);

AppDataSource.initialize()
  .then(() => {
    console.log("app data source has been intialized!!");
  })
  .catch((err) => {
    console.log("error during initializing of data source ", err);
  });

// app.get("/", async (req, res) => {
//   try {
//     const result = await pool.query("SELECT current_database()");

//     if (result.rows && result.rows.length > 0) {
//       res.send(`Connected to database: ${result.rows[0].current_database}`);
//     } else {
//       res.status(500).send("No rows returned from database");
//     }
//   } catch (error) {
//     console.error("Error while querying database:", error);
//     res.status(500).send("Database connection failedddddddddd");
//   }
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
