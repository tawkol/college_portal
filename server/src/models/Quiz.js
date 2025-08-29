import mongoose from "mongoose";

// Schema for individual questions within a quiz
const questionSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, "Question text is required"],
  },
  options: [
    {
      text: {
        type: String,
        required: [true, "Option text is required"],
      },
      isCorrect: {
        type: Boolean,
        default: false,
      },
    }
  ],
  points: {
    type: Number,
    default: 1,
    min: 0,
  },
  questionType: {
    type: String,
    enum: ["multiple-choice", "true-false", "short-answer"],
    default: "multiple-choice",
  }
});

// Schema for quiz attempts by students
const attemptSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "Student is required"],
  },
  answers: [
    {
      questionIndex: {
        type: Number,
        required: true,
      },
      selectedOptions: [Number], // Indexes of selected options
      textAnswer: String, // For short-answer questions
    }
  ],
  score: {
    type: Number,
    default: 0,
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },
  graded: {
    type: Boolean,
    default: false,
  },
  feedback: String,
});

// Main Quiz schema
const quizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Quiz title is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: [true, "Course is required"],
    },
    questions: [questionSchema],
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
    },
    availableFrom: {
      type: Date,
      default: Date.now,
    },
    timeLimit: {
      type: Number, // Time limit in minutes
      default: 30,
    },
    totalPoints: {
      type: Number,
      default: 0,
    },
    attempts: [attemptSchema],
    allowMultipleAttempts: {
      type: Boolean,
      default: false,
    },
    maxAttempts: {
      type: Number,
      default: 1,
    },
    published: {
      type: Boolean,
      default: false,
    }
  },
  { timestamps: true }
);

// Pre-save hook to calculate total points
quizSchema.pre('save', function(next) {
  // Calculate total points based on questions
  if (this.questions && this.questions.length > 0) {
    this.totalPoints = this.questions.reduce((total, question) => total + question.points, 0);
  }
  next();
});

const Quiz = mongoose.model("Quiz", quizSchema);

export default Quiz;
