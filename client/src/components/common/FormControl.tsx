import {
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { ZodType } from "zod";

interface FormControlProps<T extends Record<string, any>> {
  title: string;
  schema: ZodType<T>;
  defaultValues: Partial<T>;
  onSubmit: SubmitHandler<T>;
  fields: Array<{
    name: keyof T;
    label: string;
    type?: string;
    required?: boolean;
  }>;
  submitText: string;
  isLoading?: boolean;
  error?: string | null;
  successMessage?: string | null;
}

function FormControl<T extends Record<string, any>>({
  title,
  schema,
  defaultValues,
  onSubmit,
  fields,
  submitText,
  isLoading = false,
  error = null,
  successMessage = null,
}: Readonly<FormControlProps<T>>) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    // This is a workaround for the type mismatch between Zod and React Hook Form
    resolver: zodResolver(schema as any),
    defaultValues: defaultValues as any,
  });

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit as any)}
      sx={{ mt: 1, width: "100%", maxWidth: 500 }}
    >
      <Typography component="h1" variant="h5" sx={{ mb: 2 }}>
        {title}
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}

      {fields.map((field) => (
        <Controller
          key={String(field.name)}
          name={field.name as any}
          control={control}
          render={({ field: { onChange, value, ref } }) => (
            <TextField
              margin="normal"
              required={field.required}
              fullWidth
              id={String(field.name)}
              label={field.label}
              type={field.type || "text"}
              error={!!errors[field.name as string]}
              helperText={errors[field.name as string]?.message as string}
              onChange={onChange}
              value={value || ""}
              inputRef={ref}
              sx={{ mb: 2 }}
            />
          )}
        />
      ))}

      <Button
        type="submit"
        fullWidth
        variant="contained"
        disabled={isLoading}
        sx={{ mt: 2, mb: 2 }}
      >
        {isLoading ? <CircularProgress size={24} /> : submitText}
      </Button>
    </Box>
  );
}

export default FormControl;
