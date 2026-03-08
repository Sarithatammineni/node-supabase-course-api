import express from "express";
import supabase from "../supabaseClient.js";
import validateEnrollment from "../middleware/validateEnrollment.js";

const router = express.Router();

router.get("/", async (req, res) => {

  const { data, error } = await supabase
    .from("courses")
    .select("*");

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});



router.post(
  "/enroll",
  validateEnrollment,
  async (req, res) => {

    const { student_id, course_id } = req.body;

    const { data, error } = await supabase
      .from("enrollments")
      .insert([{ student_id, course_id }]);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json({
      message: "Student enrolled successfully",
      data
    });
  }
);

export default router;