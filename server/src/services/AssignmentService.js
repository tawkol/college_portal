import { Assignment } from "../models/index.js";

const getById = async (id, projection = "") => {
  return await Assignment.findById(id, projection);
};

const update = async (id, updates) => {
  return await Assignment.findByIdAndUpdate(id, updates, { new: true });
};

const getAll = async (filter = {}, projection = "", options = {}) => {
  const assignments = await Assignment.find(filter, projection, options);
  const totalAssignments = await Assignment.countDocuments(filter);
  return { assignments, totalAssignments };
};

const create = async (assignmentData) => {
  return await Assignment.create(assignmentData);
};

const deleteAssignment = async (id) => {
  return await Assignment.findByIdAndDelete(id);
};

const getAssignmentsByCourse = async (courseId) => {
  return await Assignment.find({ course: courseId });
};

const submitAssignment = async (assignmentId, submissionData) => {
  const assignment = await getById(assignmentId);

  if (!assignment) {
    throw new Error("Assignment not found");
  }

  // Check if student has already submitted
  const existingSubmissionIndex = assignment.submissions.findIndex(
    (submission) =>
      submission.student.toString() === submissionData.student.toString()
  );

  if (existingSubmissionIndex >= 0) {
    // Update existing submission
    assignment.submissions[existingSubmissionIndex] = {
      ...assignment.submissions[existingSubmissionIndex],
      ...submissionData,
      submissionDate: new Date(),
    };
  } else {
    // Add new submission
    assignment.submissions.push({
      ...submissionData,
      submissionDate: new Date(),
    });
  }

  return assignment.save();
};

const gradeSubmission = async (assignmentId, studentId, grade, feedback) => {
  const assignment = await getById(assignmentId);

  if (!assignment) {
    throw new Error("Assignment not found");
  }

  const submissionIndex = assignment.submissions.findIndex(
    (submission) => submission.student.toString() === studentId.toString()
  );

  if (submissionIndex < 0) {
    throw new Error("Submission not found");
  }

  assignment.submissions[submissionIndex].grade = grade;
  assignment.submissions[submissionIndex].feedback = feedback;

  return assignment.save();
};

const getStudentSubmissions = async (studentId) => {
  return await Assignment.find({
    "submissions.student": studentId,
  }).populate("course", "title code");
};

export default {
  getById,
  update,
  getAll,
  create,
  deleteAssignment,
  getAssignmentsByCourse,
  submitAssignment,
  gradeSubmission,
  getStudentSubmissions,
};
