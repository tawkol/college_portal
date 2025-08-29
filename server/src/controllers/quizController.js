import { QuizService } from "../services/index.js";

/**
 * Get all quizzes with optional filters
 */
export const getAllQuizzes = async (req, res) => {
  try {
    const filter = {};
    
    // Apply filters if provided
    if (req.query.course) filter.course = req.query.course;
    if (req.query.published !== undefined) filter.published = req.query.published === 'true';
    
    const quizzes = await QuizService.getAllQuizzes(filter);
    res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get quizzes for a specific course
 */
export const getQuizzesByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const filters = {};
    
    // Apply additional filters
    if (req.query.published !== undefined) {
      filters.published = req.query.published === 'true';
    }
    
    if (req.query.availableNow === 'true') {
      filters.availableNow = true;
    }
    
    const quizzes = await QuizService.getQuizzesByCourse(courseId, filters);
    res.status(200).json(quizzes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get a specific quiz by ID
 */
export const getQuizById = async (req, res) => {
  try {
    const { id } = req.params;
    const quiz = await QuizService.getById(id);
    
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    
    res.status(200).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create a new quiz
 */
export const createQuiz = async (req, res) => {
  try {
    const quiz = await QuizService.createQuiz(req.body);
    res.status(201).json(quiz);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Update an existing quiz
 */
export const updateQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const quiz = await QuizService.updateQuiz(id, updates);
    
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    
    res.status(200).json(quiz);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Delete a quiz
 */
export const deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await QuizService.deleteQuiz(id);
    
    if (!result) {
      return res.status(404).json({ message: "Quiz not found" });
    }
    
    res.status(200).json({ message: "Quiz deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Submit a quiz attempt
 */
export const submitQuizAttempt = async (req, res) => {
  try {
    const { id } = req.params;
    const studentId = req.user.id;
    const answers = req.body.answers;
    
    const result = await QuizService.submitQuizAttempt(id, studentId, answers);
    
    res.status(200).json({
      message: "Quiz attempt submitted successfully",
      attemptId: result.attempt._id,
      score: result.attempt.score,
      totalPoints: result.quiz.totalPoints
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Grade a quiz attempt (for instructors)
 */
export const gradeQuizAttempt = async (req, res) => {
  try {
    const { quizId, attemptId } = req.params;
    const gradingData = {
      score: req.body.score,
      feedback: req.body.feedback
    };
    
    const quiz = await QuizService.gradeQuizAttempt(quizId, attemptId, gradingData);
    
    if (!quiz) {
      return res.status(404).json({ message: "Quiz or attempt not found" });
    }
    
    res.status(200).json({ message: "Quiz attempt graded successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
