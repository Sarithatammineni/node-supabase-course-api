import supabase from "../supabaseClient.js";

const validateEnrollment = async (req, res, next) => {

  const { student_id, course_id } = req.body;

  if (!student_id || !course_id) {
    return res.status(400).json({
      message: "student_id and course_id are required"
    });
  }

  const { data: student } = await supabase
    .from("students")
    .select("*")
    .eq("id", student_id)
    .single();

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const { data: course } = await supabase
    .from("courses")
    .select("*")
    .eq("id", course_id)
    .single();

  if (!course) {
    return res.status(404).json({
      message: "Course not found"
    });
  }

  next();
};

export default validateEnrollment;