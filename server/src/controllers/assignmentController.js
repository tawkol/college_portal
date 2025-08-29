import { AssignmentService, CourseService } from "../services/index.js";
import {
  assignmentCreateSchema,
  assignmentUpdateSchema,
  submissionSchema,
  gradingSchema,
} from "../validations/assignmentSchemas.js";
import { validateRequest } from "../validations/index.js";

// Middleware to validate assignment creation
export const validateAssignmentCreate = validateRequest(assignmentCreateSchema);

// Middleware to validate assignment updates
export const validateAssignmentUpdate = validateRequest(assignmentUpdateSchema);

// Middleware to validate submissions
export const validateSubmission = validateRequest(submissionSchema);

// Middleware to validate grading
export const validateGrading = validateRequest(gradingSchema);

// Create a new assignment
export const createAssignment = async (req, res, next) => {
  try {
    // req.body has already been validated by validateAssignmentCreate middleware
    const { courseId } = req.body;

    // Verify the course exists
    const course = await CourseService.getById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        error: "Course not found",
      });
    }

    // Only the teacher of the course or an admin can create assignments
    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        error: "You are not authorized to create assignments for this course",
      });
    }

    const assignmentData = {
      ...req.body,
      course: courseId,
    };

    const assignment = await AssignmentService.create(assignmentData);

    // Add assignment to course
    course.assignments.push(assignment._id);
    await course.save();

    res.status(201).json({
      success: true,
      data: assignment,
    });
  } catch (error) {
    next(error);
  }
};

// Get all assignments
export const getAllAssignments = async (req, res, next) => {
  try {
    const assignments = await AssignmentService.getAll();

    res.status(200).json({
      success: true,
      count: assignments.length,
      data: assignments,
    });
  } catch (error) {
    next(error);
  }
};

// Get assignments by course
export const getAssignmentsByCourse = async (req, res, next) => {
  try {
    const { courseId } = req.params;
    const assignments = await AssignmentService.getAssignmentsByCourse(
      courseId
    );

    res.status(200).json({
      success: true,
      count: assignments.length,
      data: assignments,
    });
  } catch (error) {
    next(error);
  }
};

// Get assignment by ID
export const getAssignmentById = async (req, res, next) => {
  try {
    const assignment = await AssignmentService.getById(req.params.id).populate(
      "course",
      "title code"
    );

    if (!assignment) {
      return res.status(404).json({
        success: false,
        error: "Assignment not found",
      });
    }

    res.status(200).json({
      success: true,
      data: assignment,
    });
  } catch (error) {
    next(error);
  }
};

// Update assignment
export const updateAssignment = async (req, res, next) => {
  try {
    const assignment = await AssignmentService.getById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        error: "Assignment not found",
      });
    }

    // Get the course to check permissions
    const course = await CourseService.getById(assignment.course);

    // Only the teacher of the course or an admin can update assignments
    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        error: "You are not authorized to update this assignment",
      });
    }

    const updatedAssignment = await AssignmentService.update(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      data: updatedAssignment,
    });
  } catch (error) {
    next(error);
  }
};

// Delete assignment
export const deleteAssignment = async (req, res, next) => {
  try {
    const assignment = await AssignmentService.getById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        error: "Assignment not found",
      });
    }

    // Get the course to check permissions and update its assignments array
    const course = await CourseService.getById(assignment.course);

    // Only the teacher of the course or an admin can delete assignments
    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        error: "You are not authorized to delete this assignment",
      });
    }

    await AssignmentService.deleteAssignment(req.params.id);

    // Remove assignment from course
    course.assignments.pull(assignment._id);
    await course.save();

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// Submit assignment
export const submitAssignment = async (req, res, next) => {
  try {
    const { file } = req.body;

    if (!file) {
      return res.status(400).json({
        success: false,
        error: "File is required",
      });
    }

    const assignment = await AssignmentService.getById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        error: "Assignment not found",
      });
    }

    // Check if the due date has passed
    if (new Date(assignment.dueDate) < new Date()) {
      return res.status(400).json({
        success: false,
        error: "Assignment submission deadline has passed",
      });
    }

    // Get the course to check if student is enrolled
    const course = await CourseService.getById(assignment.course);

    if (!course.students.includes(req.user.id)) {
      return res.status(403).json({
        success: false,
        error: "You are not enrolled in this course",
      });
    }

    const submissionData = {
      student: req.user.id,
      file: file,
    };

    const updatedAssignment = await AssignmentService.submitAssignment(
      req.params.id,
      submissionData
    );

    res.status(200).json({
      success: true,
      data: updatedAssignment,
    });
  } catch (error) {
    next(error);
  }
};

// Grade assignment submission
export const gradeSubmission = async (req, res, next) => {
  try {
    const { studentId, grade, feedback } = req.body;

    if (!studentId || grade === undefined) {
      return res.status(400).json({
        success: false,
        error: "Student ID and grade are required",
      });
    }

    const assignment = await AssignmentService.getById(req.params.id);

    if (!assignment) {
      return res.status(404).json({
        success: false,
        error: "Assignment not found",
      });
    }

    // Get the course to check permissions
    const course = await CourseService.getById(assignment.course);

    // Only the teacher of the course or an admin can grade submissions
    if (
      req.user.role !== "admin" &&
      course.teacher.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        error:
          "You are not authorized to grade submissions for this assignment",
      });
    }

    const updatedAssignment = await AssignmentService.gradeSubmission(
      req.params.id,
      studentId,
      grade,
      feedback || ""
    );

    res.status(200).json({
      success: true,
      data: updatedAssignment,
    });
  } catch (error) {
    next(error);
  }
};

// Get student submissions
export const getStudentSubmissions = async (req, res, next) => {
  try {
    const studentId = req.params.studentId || req.user.id;
    const submissions = await AssignmentService.getStudentSubmissions(
      studentId
    );

    res.status(200).json({
      success: true,
      count: submissions.length,
      data: submissions,
    });
  } catch (error) {
    next(error);
  }
};
