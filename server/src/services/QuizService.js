import { Quiz, Course } from "../models/index.js";

const getById = async (id) => {
  return await Quiz.findById(id);
};

const getAllQuizzes = async (filter = {}, projection = "", options = {}) => {
  return await Quiz.find(filter, projection, options).populate("course", "title code");
};

const getQuizzesByCourse = async (courseId) => {
  return await Quiz.find({ course: courseId }).populate("course", "title code");
};

const createQuiz = async (quizData) => {
  const quiz = await Quiz.create(quizData);
  
  // Add reference to the course
  if (quiz.course) {
    await Course.findByIdAndUpdate(
      quiz.course,
      { $addToSet: { quizzes: quiz._id } },
      { new: true }
    );
  }
  
  return quiz;
};

const updateQuiz = async (id, updates) => {
  return await Quiz.findByIdAndUpdate(id, updates, { new: true });
};

const deleteQuiz = async (id) => {
  const quiz = await Quiz.findById(id);
  if (!quiz) return null;
  
  // Remove reference from the course
  if (quiz.course) {
    await Course.findByIdAndUpdate(
      quiz.course,
      { $pull: { quizzes: quiz._id } }
    );
  }
  
  return await Quiz.findByIdAndDelete(id);
};

const submitQuizAttempt = async (quizId, studentId, answers) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) return null;
  
  // Check if student has already attempted the quiz
  const existingAttempts = quiz.attempts.filter(
    attempt => attempt.student.toString() === studentId
  ).length;
  
  if (!quiz.allowMultipleAttempts && existingAttempts > 0) {
    throw new Error("Multiple attempts not allowed");
  }
  
  if (quiz.maxAttempts && existingAttempts >= quiz.maxAttempts) {
    throw new Error("Maximum attempts reached");
  }
  
  // Auto-grade multiple-choice questions
  let score = 0;
  const gradedAnswers = answers.map(answer => {
    if (answer.questionIndex >= quiz.questions.length) {
      return answer; // Skip invalid question index
    }
    
    const question = quiz.questions[answer.questionIndex];
    
    // Only grade multiple-choice and true-false questions automatically
    if (["multiple-choice", "true-false"].includes(question.questionType)) {
      let correct = true;
      
      // For each selected option, check if it's correct
      if (answer.selectedOptions && answer.selectedOptions.length > 0) {
        for (const optionIndex of answer.selectedOptions) {
          if (optionIndex >= question.options.length || !question.options[optionIndex].isCorrect) {
            correct = false;
            break;
          }
        }
        
        // Also check if all correct options are selected
        const correctOptionIndexes = question.options
          .map((option, index) => option.isCorrect ? index : -1)
          .filter(index => index !== -1);
        
        if (correctOptionIndexes.length !== answer.selectedOptions.length) {
          correct = false;
        }
      } else {
        correct = false;
      }
      
      if (correct) {
        score += question.points;
      }
    }
    
    return answer;
  });
  
  // Create attempt object
  const attempt = {
    student: studentId,
    answers: gradedAnswers,
    score: score,
    submittedAt: new Date(),
    graded: true, // Auto-graded for multiple-choice questions
  };
  
  // Add attempt to quiz
  quiz.attempts.push(attempt);
  await quiz.save();
  
  return {
    attempt,
    quiz
  };
};

const gradeQuizAttempt = async (quizId, attemptId, gradingData) => {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) return null;
  
  const attemptIndex = quiz.attempts.findIndex(
    attempt => attempt._id.toString() === attemptId
  );
  
  if (attemptIndex === -1) return null;
  
  // Update the attempt with the provided score and feedback
  quiz.attempts[attemptIndex].score = gradingData.score;
  quiz.attempts[attemptIndex].feedback = gradingData.feedback;
  quiz.attempts[attemptIndex].graded = true;
  
  await quiz.save();
  
  return quiz;
};

export default {
  getById,
  getAllQuizzes,
  getQuizzesByCourse,
  createQuiz,
  updateQuiz,
  deleteQuiz,
  submitQuizAttempt,
  gradeQuizAttempt
};
