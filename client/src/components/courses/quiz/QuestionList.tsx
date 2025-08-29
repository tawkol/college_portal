import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { useFieldArray } from "react-hook-form";
import QuestionForm from "./QuestionForm";

interface QuestionListProps {
  control: any;
  errors: any;
}

const QuestionList: React.FC<QuestionListProps> = ({ control, errors }) => {
  // Field array for managing questions
  const {
    fields: questionFields,
    append: appendQuestion,
    remove: removeQuestion,
  } = useFieldArray({
    control,
    name: "questions",
  });

  const addQuestionByType = (
    type: "multiple-choice" | "true-false" | "short-answer"
  ) => {
    const newQuestion: any = {
      text: "",
      questionType: type,
      points: 1,
      options: [],
    };

    // Add appropriate options based on question type
    if (type === "multiple-choice") {
      newQuestion.options = [
        { text: "", isCorrect: false },
        { text: "", isCorrect: false },
      ];
    } else if (type === "true-false") {
      newQuestion.options = [
        { text: "True", isCorrect: false },
        { text: "False", isCorrect: false },
      ];
    }

    appendQuestion(newQuestion);
  };

  return (
    <Box>
      <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>
        Questions
      </Typography>

      {questionFields.map((field, index) => (
        <QuestionForm
          key={field.id}
          index={index}
          control={control}
          errors={errors}
          onRemove={() => removeQuestion(index)}
          isRemoveDisabled={questionFields.length === 1}
        />
      ))}

      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexDirection: { xs: "column", sm: "row" },
        }}
      >
        <Button
          startIcon={<AddIcon />}
          onClick={() => addQuestionByType("multiple-choice")}
          variant="outlined"
          color="primary"
        >
          Add Multiple Choice
        </Button>

        <Button
          startIcon={<AddIcon />}
          onClick={() => addQuestionByType("true-false")}
          variant="outlined"
          color="secondary"
        >
          Add True/False
        </Button>

        <Button
          startIcon={<AddIcon />}
          onClick={() => addQuestionByType("short-answer")}
          variant="outlined"
          color="info"
        >
          Add Short Answer
        </Button>
      </Box>
    </Box>
  );
};

export default QuestionList;
