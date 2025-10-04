import express from "express";
import studentMockRoutes from "./Router/student.js";
import instructor from './Router/instructor.js'
import admin from './Router/admin.js'

const app = express();

app.use(express.json());

app.use("/api/student", studentMockRoutes);

app.use("/api/instructor", instructor);

app.use("/api/admin",admin)

app.listen(3000, () => {
  console.log("Mock API running at http://localhost:3000/api/student");
});
