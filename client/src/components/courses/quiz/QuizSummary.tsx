import React from "react";
import { Box, Typography, Chip, Divider } from "@mui/material";

interface QuizSummaryProps {
  title: string;
  totalPoints: number;
  questionsCount: number;
  questionTypesCounts: {
    multipleChoice: number;
    trueFalse: number;
    shortAnswer: number;
  };
  timeLimit: number;
  published: boolean;
  allowMultipleAttempts: boolean;
  maxAttempts: number;
}

const QuizSummary: React.FC<QuizSummaryProps> = ({
  title,
  totalPoints,
  questionsCount,
  questionTypesCounts,
  timeLimit,
  published,
  allowMultipleAttempts,
  maxAttempts,
}) => {
  const { multipleChoice, trueFalse, shortAnswer } = questionTypesCounts;

  return (
    <>
      {/* Quiz Summary Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          bgcolor: "primary.light",
          color: "primary.contrastText",
          p: 2,
          borderRadius: 1,
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>
            {title || "New Quiz"}
          </Typography>
          <Typography variant="body2">
            Total Questions: {questionsCount}
          </Typography>
          <Typography variant="body2">
            Question Types:{" "}
            {[
              multipleChoice > 0 ? `${multipleChoice} Multiple Choice` : "",
              trueFalse > 0 ? `${trueFalse} True/False` : "",
              shortAnswer > 0 ? `${shortAnswer} Short Answer` : "",
            ]
              .filter(Boolean)
              .join(", ")}
          </Typography>
        </Box>
        <Box>
          <Typography variant="h6">Total Points: {totalPoints}</Typography>
        </Box>
      </Box>

      {/* Quiz Preview/Summary Section */}
      {questionsCount > 0 && (
        <Box sx={{ mt: 3, p: 2, bgcolor: "grey.50", borderRadius: 1 }}>
          <Typography variant="h6" gutterBottom>
            Quiz Summary
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
            <Chip
              label={`${questionsCount} Question${
                questionsCount !== 1 ? "s" : ""
              }`}
              color="primary"
              size="small"
            />
            <Chip
              label={`${totalPoints} Total Points`}
              color="secondary"
              size="small"
            />
            <Chip
              label={`${timeLimit} min Time Limit`}
              color="info"
              size="small"
            />
            <Chip
              label={published ? "Published" : "Draft"}
              color={published ? "success" : "default"}
              size="small"
            />
          </Box>

          <Divider sx={{ my: 1 }} />

          <Typography variant="caption" color="text.secondary">
            This quiz will be {published ? "published" : "saved as a draft"} and
            can be edited later.
            {allowMultipleAttempts
              ? ` Students will be allowed up to ${maxAttempts} attempts.`
              : " Students will be allowed only one attempt."}
          </Typography>
        </Box>
      )}
    </>
  );
};

export default QuizSummary;
