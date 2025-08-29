import React, { useState, useEffect } from "react";
import {
  Typography,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Loading from "../common/Loading";
import ErrorView from "../common/ErrorView";
import type { Quiz, CreateQuizDto } from "../../types/quiz";
import { createQuiz, deleteQuiz } from "../../services/quizService";

// Import our new components
import QuizItem from "./quiz/QuizItem";
import QuizBasicForm from "./quiz/QuizBasicForm";
import QuestionList from "./quiz/QuestionList";
import QuizSummary from "./quiz/QuizSummary";
import { quizSchema, defaultQuizFormValues } from "./quiz/quizSchema";
import type { QuizFormValues } from "./quiz/quizSchema";
import DeleteConfirmationDialog from "../common/DeleteConfirmationDialog";

interface QuizzesListProps {
  courseId: string;
  quizzes: Quiz[];
  loading: boolean;
  error: string | null;
  isTeacherOrAdmin: boolean;
  onRefresh: () => void;
}

const QuizzesList: React.FC<QuizzesListProps> = ({
  courseId,
  quizzes,
  loading,
  error,
  isTeacherOrAdmin,
  onRefresh,
}) => {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [quizToDelete, setQuizToDelete] = useState<Quiz | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Form setup
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<QuizFormValues>({
    resolver: zodResolver(quizSchema),
    defaultValues: defaultQuizFormValues,
  });

  // Watch questions to calculate total points
  const questions = watch("questions");
  const timeLimit = watch("timeLimit");
  const published = watch("published");
  const allowMultipleAttempts = watch("allowMultipleAttempts");
  const maxAttempts = watch("maxAttempts");

  // Calculate total points whenever questions or their points change
  useEffect(() => {
    const total = questions.reduce(
      (sum, question) => sum + (question.points || 0),
      0
    );
    setValue("totalPoints", total);
  }, [questions, setValue]);

  // Handle creating a new quiz
  const handleCreateQuiz = async (data: QuizFormValues) => {
    setCreateLoading(true);
    try {
      // Process the questions based on their type
      const processedQuestions = data.questions.map((question) => {
        // For short-answer questions, we don't need options
        if (question.questionType === "short-answer") {
          return {
            ...question,
            options: [], // Empty options for short-answer questions
          };
        }

        // For true-false questions, ensure we have the correct options
        if (question.questionType === "true-false") {
          // Make sure we have True and False options, with exactly one correct
          const trueOption = {
            text: "True",
            isCorrect:
              question.options.find((o) => o.text === "True")?.isCorrect ||
              false,
          };
          const falseOption = {
            text: "False",
            isCorrect:
              question.options.find((o) => o.text === "False")?.isCorrect ||
              false,
          };
          return {
            ...question,
            options: [trueOption, falseOption],
          };
        }

        // For multiple-choice, make sure all options have text
        return {
          ...question,
          options: question.options.filter(
            (option) => option.text.trim() !== ""
          ),
        };
      });

      // Check that at least one option is marked as correct for each question
      const hasUncorrectedQuestions = data.questions.some((question) => {
        if (question.questionType === "short-answer") {
          return false; // Short answer questions don't need correct options
        }
        return !question.options.some((option) => option.isCorrect);
      });

      if (hasUncorrectedQuestions) {
        alert("Each question must have at least one correct option selected.");
        return;
      }

      const quizData: CreateQuizDto = {
        ...data,
        questions: processedQuestions,
        course: courseId,
      };

      await createQuiz(quizData);
      setCreateDialogOpen(false);
      reset();
      onRefresh();
    } catch (error: any) {
      console.error("Failed to create quiz:", error);
      // Show the error message to the user
      alert(
        error.response?.data?.message ||
          "Failed to create quiz. Please try again."
      );
    } finally {
      setCreateLoading(false);
    }
  };

  // Handle opening delete confirmation dialog
  const handleOpenDeleteDialog = (quiz: Quiz) => {
    setQuizToDelete(quiz);
    setDeleteDialogOpen(true);
  };

  // Handle deleting a quiz
  const handleDeleteQuiz = async () => {
    if (!quizToDelete) return;

    setDeleteLoading(true);
    try {
      await deleteQuiz(quizToDelete._id);
      setDeleteDialogOpen(false);
      setQuizToDelete(null);
      onRefresh();
    } catch (error) {
      console.error("Failed to delete quiz:", error);
    } finally {
      setDeleteLoading(false);
    }
  };

  // Calculate question type counts for summary
  const questionTypesCounts = {
    multipleChoice: questions.filter(
      (q) => q.questionType === "multiple-choice"
    ).length,
    trueFalse: questions.filter((q) => q.questionType === "true-false").length,
    shortAnswer: questions.filter((q) => q.questionType === "short-answer")
      .length,
  };

  // Placeholder for quiz view function
  const handleViewQuiz = (quiz: Quiz) => {
    console.log("View quiz:", quiz._id);
    // Navigation logic would go here
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={onRefresh} />;
  }

  return (
    <Box>
      {quizzes.length === 0 ? (
        <Typography variant="body1" color="text.secondary" sx={{ py: 2 }}>
          No quizzes available for this course.
          {isTeacherOrAdmin && " Click the button below to add a quiz."}
        </Typography>
      ) : (
        <Box>
          {quizzes.map((quiz) => (
            <QuizItem
              key={quiz._id}
              quiz={quiz}
              isTeacherOrAdmin={isTeacherOrAdmin}
              onDelete={handleOpenDeleteDialog}
              onView={handleViewQuiz}
            />
          ))}
        </Box>
      )}

      {isTeacherOrAdmin && (
        <Button
          id="add-quiz-btn"
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{ mt: 2 }}
          onClick={() => setCreateDialogOpen(true)}
        >
          Add New Quiz
        </Button>
      )}

      {/* Create Quiz Dialog */}
      <Dialog
        open={createDialogOpen}
        onClose={() => !createLoading && setCreateDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Create New Quiz</DialogTitle>
        <form onSubmit={handleSubmit(handleCreateQuiz)}>
          <DialogContent>
            {/* Quiz Summary Component */}
            <QuizSummary
              title={watch("title")}
              totalPoints={watch("totalPoints")}
              questionsCount={questions.length}
              questionTypesCounts={questionTypesCounts}
              timeLimit={timeLimit || 0}
              published={published || false}
              allowMultipleAttempts={allowMultipleAttempts || false}
              maxAttempts={maxAttempts || 1}
            />

            {/* Quiz Basic Form */}
            <QuizBasicForm control={control} errors={errors} />

            {/* Question List Component */}
            <QuestionList control={control} errors={errors} />
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setCreateDialogOpen(false)}
              disabled={createLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={createLoading || questions.length === 0}
            >
              {createLoading ? "Creating..." : "Create Quiz"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmationDialog
        open={deleteDialogOpen}
        dialogTitle="Delete Quiz"
        itemTitle={quizToDelete?.title}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteQuiz}
        isDeleting={deleteLoading}
      />
    </Box>
  );
};

export default QuizzesList;
