import React, { useState, useEffect } from "react";
import {
  Typography,
  Box,
  Button,
  TextField,
  FormHelperText,
  IconButton,
  Checkbox,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  CheckCircleOutline as CheckCircleOutlineIcon,
} from "@mui/icons-material";
import { useFieldArray, Controller } from "react-hook-form";
import type { QuestionType } from "../../../types/quiz";

interface OptionsManagerProps {
  control: any; // Control from useForm
  index: number; // Question index
  errors: any; // Form errors
  questionType: QuestionType;
  register?: any; // Optional register function from useForm
}

const OptionsManager: React.FC<OptionsManagerProps> = ({
  control,
  index,
  errors,
  questionType,
}) => {
  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: `questions.${index}.options`,
  });

  const [hasMultipleCorrect, setHasMultipleCorrect] = useState(false);

  // Set up options for true/false questions
  const setupTrueFalseOptions = () => {
    // Replace with standard true/false options
    replace([
      { text: "True", isCorrect: false },
      { text: "False", isCorrect: false },
    ]);
  };

  // Handle setting up initial options when question type changes
  useEffect(() => {
    if (questionType === "true-false") {
      setupTrueFalseOptions();
    } else if (questionType === "multiple-choice" && fields.length < 2) {
      // Ensure multiple choice questions have at least 2 options
      while (fields.length < 2) {
        append({ text: "", isCorrect: false });
      }
    }
  }, [questionType, fields.length, append, replace]);

  // Check if multiple options are marked as correct
  useEffect(() => {
    const correctCount = fields.filter((field: any) => field.isCorrect).length;
    setHasMultipleCorrect(correctCount > 1);
  }, [fields]);

  // Validate that at least one option is correct
  const hasCorrectOption = fields.some((field: any) => field.isCorrect);

  // Function to handle single correct answer for true/false questions
  const handleTrueFalseChange = (optionIndex: number, value: boolean) => {
    if (value) {
      // If setting an option to correct, set all others to incorrect
      fields.forEach((_: any, idx: number) => {
        if (idx !== optionIndex) {
          control._formValues.questions[index].options[idx].isCorrect = false;
        }
      });
    }
  };

  return (
    <Box>
      {/* Warning for multiple-choice with no correct answers */}
      {questionType === "multiple-choice" &&
        fields.length > 0 &&
        !hasCorrectOption && (
          <Box sx={{ mb: 2, p: 1, bgcolor: "warning.light", borderRadius: 1 }}>
            <Typography
              variant="caption"
              color="warning.dark"
              sx={{ display: "flex", alignItems: "center" }}
            >
              <CheckCircleOutlineIcon fontSize="small" sx={{ mr: 0.5 }} />
              At least one option must be marked as correct
            </Typography>
          </Box>
        )}

      {/* Warning for true/false with no correct answer */}
      {questionType === "true-false" && !hasCorrectOption && (
        <Box sx={{ mb: 2, p: 1, bgcolor: "warning.light", borderRadius: 1 }}>
          <Typography
            variant="caption"
            color="warning.dark"
            sx={{ display: "flex", alignItems: "center" }}
          >
            <CheckCircleOutlineIcon fontSize="small" sx={{ mr: 0.5 }} />
            Select the correct answer: True or False
          </Typography>
        </Box>
      )}

      {fields.map((field: any, optionIndex: number) => (
        <Box
          key={field.id}
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 1,
            bgcolor: field.isCorrect
              ? "rgba(76, 175, 80, 0.08)"
              : "transparent",
            borderRadius: 1,
            p: 1,
            border: field.isCorrect
              ? "1px solid rgba(76, 175, 80, 0.3)"
              : "1px solid transparent",
          }}
        >
          <Controller
            name={`questions.${index}.options.${optionIndex}.isCorrect`}
            control={control}
            render={({ field: checkboxField }) => (
              <Checkbox
                checked={checkboxField.value}
                onChange={(e) => {
                  const newValue = e.target.checked;
                  checkboxField.onChange(newValue);

                  // For true/false, only one option can be correct
                  if (questionType === "true-false" && newValue) {
                    handleTrueFalseChange(optionIndex, newValue);
                  }
                }}
                color="success"
                icon={<RadioButtonUncheckedIcon />}
                checkedIcon={<CheckCircleIcon />}
                sx={{ mr: 1 }}
              />
            )}
          />

          <Controller
            name={`questions.${index}.options.${optionIndex}.text`}
            control={control}
            render={({ field: textField }) => (
              <TextField
                {...textField}
                label={`Option ${optionIndex + 1}${
                  field.isCorrect ? " (Correct)" : ""
                }`}
                size="small"
                fullWidth
                disabled={questionType === "true-false"}
                error={
                  !!errors?.questions?.[index]?.options?.[optionIndex]?.text
                }
                helperText={
                  errors?.questions?.[index]?.options?.[optionIndex]?.text
                    ?.message
                }
                InputProps={{
                  endAdornment: field.isCorrect && (
                    <CheckCircleIcon
                      fontSize="small"
                      color="success"
                      sx={{ opacity: 0.7, ml: 1 }}
                    />
                  ),
                }}
              />
            )}
          />

          {questionType === "multiple-choice" && (
            <IconButton
              size="small"
              color="error"
              onClick={() => remove(optionIndex)}
              disabled={fields.length <= 2}
              sx={{ ml: 1 }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          )}
        </Box>
      ))}

      {questionType === "multiple-choice" && (
        <Button
          startIcon={<AddIcon />}
          onClick={() => append({ text: "", isCorrect: false })}
          size="small"
          variant="outlined"
          sx={{ mt: 1 }}
        >
          Add Option
        </Button>
      )}

      {/* Display errors for the options array */}
      {errors?.questions?.[index]?.options?.message && (
        <FormHelperText error sx={{ mt: 1 }}>
          {errors.questions[index].options.message}
        </FormHelperText>
      )}
    </Box>
  );
};

export default OptionsManager;
