import React from "react";
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import { Controller } from "react-hook-form";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";

interface AssignmentFormProps {
  control: any;
  errors: any;
}

const AssignmentForm: React.FC<AssignmentFormProps> = ({ control, errors }) => {
  return (
    <Box>
      <Controller
        name="title"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label="Assignment Title"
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
          name="totalMarks"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              type="number"
              label="Total Marks"
              fullWidth
              InputProps={{ inputProps: { min: 1, max: 100 } }}
              error={!!errors.totalMarks}
              helperText={errors.totalMarks?.message}
              onChange={(e) => {
                const value = parseInt(e.target.value);
                field.onChange(isNaN(value) ? 1 : value);
              }}
            />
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
              {errors.published && (
                <FormHelperText error>
                  {errors.published.message}
                </FormHelperText>
              )}
            </FormControl>
          )}
        />
      </Box>
    </Box>
  );
};

export default AssignmentForm;
