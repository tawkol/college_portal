import { CourseService } from "../services/index.js";
import {
  courseCreateSchema,
  courseUpdateSchema,
  enrollmentSchema,
} from "../validations/courseSchemas.js";
import { validateRequest } from "../validations/index.js";

// Middleware to validate course creation
export const validateCourseCreate = validateRequest(courseCreateSchema);

// Middleware to validate course updates
export const validateCourseUpdate = validateRequest(courseUpdateSchema);

// Middleware to validate enrollment
export const validateEnrollment = validateRequest(enrollmentSchema);

// Create a new course
export const createCourse = async (req, res, next) => {
  try {
    // req.body has already been validated by validateCourseCreate middleware

    // Only teachers and admins can create courses
    if (req.user.role !== "teacher" && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        error: "Only teachers and admins can create courses",
      });
    }

    const courseData = {
      ...req.body,
      teacher: req.body.teacher || req.user.id, // Default to current user if teacher not specified
    };

    const course = await CourseService.create(courseData);

    res.status(201).json({
      success: true,
      data: course,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        error: "Course with this code already exists",
      });
    }
    next(error);
  }
};

// Get all courses
export const getAllCourses = async (req, res, next) => {
  try {
    const courses = await CourseService.getAll();

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};

// Get course by ID
export const getCourseById = async (req, res, next) => {
  try {
    const course = await CourseService.getById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        error: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// Update course
export const updateCourse = async (req, res, next) => {
  try {
    const course = await CourseService.getById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        error: "Course not found",
      });
    }

    // Only the teacher of the course or an admin can update it
    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        error: "You are not authorized to update this course",
      });
    }

    const updatedCourse = await CourseService.update(req.params.id, req.body);

    res.status(200).json({
      success: true,
      data: updatedCourse,
    });
  } catch (error) {
    next(error);
  }
};

// Delete course
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await CourseService.getById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        error: "Course not found",
      });
    }

    // Only the teacher of the course or an admin can delete it
    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        error: "You are not authorized to delete this course",
      });
    }

    await CourseService.delete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// Enroll a student in a course
export const enrollStudent = async (req, res, next) => {
  try {
    const { studentId } = req.body;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        error: "Student ID is required",
      });
    }

    const course = await CourseService.enrollStudent(req.params.id, studentId);

    if (!course) {
      return res.status(404).json({
        success: false,
        error: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// Unenroll a student from a course
export const unenrollStudent = async (req, res, next) => {
  try {
    const { studentId } = req.body;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        error: "Student ID is required",
      });
    }

    const course = await CourseService.unenrollStudent(
      req.params.id,
      studentId
    );

    if (!course) {
      return res.status(404).json({
        success: false,
        error: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// Get courses taught by a teacher
export const getTeacherCourses = async (req, res, next) => {
  try {
    const teacherId = req.params.id || req.user.id;
    const courses = await CourseService.getCoursesByTeacher(teacherId);

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};

// Get courses taken by a student
export const getStudentCourses = async (req, res, next) => {
  try {
    const studentId = req.params.id || req.user.id;
    const courses = await CourseService.getCoursesByStudent(studentId);

    res.status(200).json({
      success: true,
      count: courses.length,
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};
