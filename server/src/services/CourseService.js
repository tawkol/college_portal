import { Course } from "../models/index.js";

const getById = async (id, projection = "") => {
  return await Course.findById(id, projection)
    .populate("teacher", "fullname email")
    .populate("students", "fullname email")
    .populate("assignments");
};

const update = async (id, updates) => {
  return await Course.findByIdAndUpdate(id, updates, { new: true });
};

const getAll = async (filter = {}, projection = "", options = {}) => {
  const courses = await Course.find(filter, projection, options);
  const totalCourses = await Course.countDocuments(filter);
  return { courses, totalCourses };
};

const create = async (courseData) => {
  return await Course.create(courseData);
};

const deleteCourse = async (id) => {
  return await Course.findByIdAndDelete(id);
};

const findByCode = async (code) => {
  return await Course.findOne({ code });
};

const getCoursesByTeacher = async (teacherId) => {
  return await Course.find({ teacher: teacherId }).populate(
    "teacher",
    "fullname email"
  );
};

const getCoursesByStudent = async (studentId) => {
  return await Course.find({ students: studentId }).populate(
    "teacher",
    "fullname email"
  );
};

const enrollStudent = async (courseId, studentId) => {
  return await Course.findByIdAndUpdate(
    courseId,
    { $addToSet: { students: studentId } },
    { new: true }
  );
};

const unenrollStudent = async (courseId, studentId) => {
  return await Course.findByIdAndUpdate(
    courseId,
    { $pull: { students: studentId } },
    { new: true }
  );
};

const getCoursesWithDetails = async () => {
  return await Course.find()
    .populate("teacher", "fullname email")
    .populate("students", "fullname email")
    .populate("assignments");
};

export default {
  getById,
  update,
  getAll,
  create,
  deleteCourse,
  findByCode,
  getCoursesByTeacher,
  getCoursesByStudent,
  enrollStudent,
  unenrollStudent,
  getCoursesWithDetails,
};
