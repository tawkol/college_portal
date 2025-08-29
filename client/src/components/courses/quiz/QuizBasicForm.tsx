import React from "react";
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Controller } from "react-hook-form";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

interface QuizBasicFormProps {
  control: any;
  errors: any;
}

const QuizBasicForm: React.FC<QuizBasicFormProps> = ({ control, errors }) => {
  return (
    <Box>
      <Controller
        name="title"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Quiz Title"
            fullWidth
            margin="normal"
            error={!!errors.title}
            helperText={errors.title?.message}
          />
        )}
      />

      <Controller
        name="description"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Description"
            fullWidth
            multiline
            rows={3}
            margin="normal"
            error={!!errors.description}
            helperText={errors.description?.message}
          />
        )}
      />

      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexDirection: { xs: "column", sm: "row" },
          mt: 2,
        }}
      >
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Controller
            name="availableFrom"
            control={control}
            render={({ field }) => (
              <DateTimePicker
                label="Available From"
                value={field.value}
                onChange={field.onChange}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: !!errors.availableFrom,
                    helperText: errors.availableFrom?.message,
                  },
                }}
              />
            )}
          />
        </LocalizationProvider>

        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Controller
            name="dueDate"
            control={control}
            render={({ field }) => (
              <DateTimePicker
                label="Due Date"
                value={field.value}
                onChange={field.onChange}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    error: !!errors.dueDate,
                    helperText: errors.dueDate?.message,
                  },
                }}
              />
            )}
          />
        </LocalizationProvider>
      </Box>

      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexDirection: { xs: "column", sm: "row" },
          mt: 2,
        }}
      >
        <Controller
          name="timeLimit"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label="Time Limit (minutes)"
              fullWidth
              InputProps={{ inputProps: { min: 1, max: 180 } }}
              error={!!errors.timeLimit}
              helperText={errors.timeLimit?.message}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                field.onChange(isNaN(value) ? 1 : value);
              }}
            />
          )}
        />

        <Controller
          name="maxAttempts"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label="Max Attempts"
              fullWidth
              InputProps={{ inputProps: { min: 1 } }}
              disabled={!control._formValues.allowMultipleAttempts}
              error={!!errors.maxAttempts}
              helperText={errors.maxAttempts?.message}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                field.onChange(isNaN(value) ? 1 : value);
              }}
            />
          )}
        />

        <Controller
          name="allowMultipleAttempts"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth>
              <InputLabel>Allow Multiple Attempts</InputLabel>
              <Select
                {...field}
                label="Allow Multiple Attempts"
                value={field.value ? "yes" : "no"}
                onChange={(e) => {
                  field.onChange(e.target.value === "yes");
                }}
              >
                <MenuItem value="yes">Yes</MenuItem>
                <MenuItem value="no">No</MenuItem>
              </Select>
            </FormControl>
          )}
        />

        <Controller
          name="published"
          control={control}
          render={({ field }) => (
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                {...field}
                label="Status"
                value={field.value ? "published" : "draft"}
                onChange={(e) => {
                  field.onChange(e.target.value === "published");
                }}
              >
                <MenuItem value="published">Published</MenuItem>
                <MenuItem value="draft">Draft</MenuItem>
              </Select>
            </FormControl>
          )}
        />
      </Box>
    </Box>
  );
};

export default QuizBasicForm;
