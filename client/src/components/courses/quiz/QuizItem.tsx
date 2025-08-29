import React from "react";
import {
  Box,
  Typography,
  Chip,
  Paper,
  Button,
  IconButton,
} from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon } from "@mui/icons-material";
import type { Quiz } from "../../../types/quiz";

interface QuizItemProps {
  quiz: Quiz;
  isTeacherOrAdmin: boolean;
  onDelete: (quiz: Quiz) => void;
  onEdit?: (quiz: Quiz) => void;
  onView: (quiz: Quiz) => void;
}

const QuizItem: React.FC<QuizItemProps> = ({
  quiz,
  isTeacherOrAdmin,
  onDelete,
  onEdit,
  onView,
}) => {
  return (
    <Paper sx={{ p: 2, mb: 2, borderLeft: 4, borderColor: "primary.main" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <Typography variant="h6">{quiz.title}</Typography>
        {isTeacherOrAdmin && (
          <Box>
            {onEdit && (
              <IconButton
                size="small"
                color="primary"
                onClick={() => onEdit(quiz)}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            )}
            <IconButton
              size="small"
              color="error"
              onClick={() => onDelete(quiz)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Box>
      <Typography variant="body2" color="text.secondary">
        {quiz.description || "No description provided"}
      </Typography>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
        <Chip
          size="small"
          label={`Due: ${new Date(quiz.dueDate).toLocaleDateString()}`}
        />
        <Chip size="small" label={`Points: ${quiz.totalPoints}`} />
        <Chip size="small" label={`Questions: ${quiz.questions.length}`} />
        <Chip
          size="small"
          label={quiz.published ? "Published" : "Draft"}
          color={quiz.published ? "success" : "default"}
        />
      </Box>
      <Box sx={{ mt: 2 }}>
        <Button size="small" variant="outlined" onClick={() => onView(quiz)}>
          View Quiz
        </Button>
      </Box>
    </Paper>
  );
};

export default QuizItem;
