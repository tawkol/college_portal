import React from "react";
import {
  Box,
  Paper,
  IconButton,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import { Controller } from "react-hook-form";
import OptionsManager from "./OptionsManager";
import type { QuestionType } from "../../../types/quiz";

interface QuestionFormProps {
  index: number;
  control: any;
  errors: any;
  onRemove: () => void;
  isRemoveDisabled: boolean;
}

const QuestionForm: React.FC<QuestionFormProps> = ({
  index,
  control,
  errors,
  onRemove,
  isRemoveDisabled,
}) => {
  return (
    <Paper sx={{ p: 2, mb: 2, bgcolor: "grey.50" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="subtitle1">Question {index + 1}</Typography>
        <IconButton
          size="small"
          color="error"
          onClick={onRemove}
          disabled={isRemoveDisabled}
        >
          <DeleteIcon />
        </IconButton>
      </Box>

      <Controller
        name={`questions.${index}.text`}
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Question Text"
            fullWidth
            margin="normal"
            error={!!errors.questions?.[index]?.text}
            helperText={errors.questions?.[index]?.text?.message}
          />
        )}
      />

      <Box
        sx={{
          display: "flex",
          gap: 2,
          alignItems: "center",
          mt: 1,
        }}
      >
        <Controller
          name={`questions.${index}.questionType`}
          control={control}
          render={({ field }) => (
            <FormControl
              sx={{ minWidth: 200 }}
              error={!!errors.questions?.[index]?.questionType}
            >
              <InputLabel>Question Type</InputLabel>
              <Select {...field} label="Question Type">
                <MenuItem value="multiple-choice">Multiple Choice</MenuItem>
                <MenuItem value="true-false">True/False</MenuItem>
                <MenuItem value="short-answer">Short Answer</MenuItem>
              </Select>
              <FormHelperText>
                {errors.questions?.[index]?.questionType?.message}
              </FormHelperText>
            </FormControl>
          )}
        />

        <Controller
          name={`questions.${index}.points`}
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label="Points"
              sx={{ width: 100 }}
              InputProps={{ inputProps: { min: 1 } }}
              error={!!errors.questions?.[index]?.points}
              helperText={errors.questions?.[index]?.points?.message}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                field.onChange(isNaN(value) ? 1 : value);
              }}
            />
          )}
        />
      </Box>

      {/* Show different content based on question type */}
      {control._formValues.questions[index].questionType !== "short-answer" ? (
        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Options
          </Typography>
          <OptionsManager
            control={control}
            index={index}
            errors={errors}
            questionType={
              control._formValues.questions[index].questionType as QuestionType
            }
          />
        </Box>
      ) : (
        <Box sx={{ mt: 2, p: 2, bgcolor: "grey.100", borderRadius: 1 }}>
          <Typography variant="subtitle2" gutterBottom>
            Short Answer Question
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Students will provide a text response. You will need to manually
            grade this type of question.
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default QuestionForm;
