import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAppSelector } from "../../hooks/useRedux";
import { getAllUsers } from "../../services/authService";
import type { User } from "../../types/auth";
import type {
  Course,
  CourseCreateData,
  CourseUpdateData,
} from "../../types/course";
import { courseSchema } from "../../utils/validationSchemas";

interface CourseFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CourseCreateData | CourseUpdateData) => Promise<void>;
  initialData?: Course | null;
  isSubmitting: boolean;
}

// Use the same structure as defined by Zod schema
export type CourseFormData = {
  code: string;
  title: string;
  description: string;
  creditHours: number;
  teacher?: string;
};

const CourseForm = ({
  open,
  onClose,
  onSubmit,
  initialData,
  isSubmitting,
}: CourseFormProps) => {
  const { user } = useAppSelector((state) => state.auth);
  const [teachers, setTeachers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const isAdmin = user?.role === "admin";

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      code: "",
      title: "",
      description: "",
      creditHours: 3,
      teacher: "",
    },
  });

  // Load teachers if user is admin
  useEffect(() => {
    const fetchTeachers = async () => {
      if (isAdmin && open) {
        setLoading(true);
        try {
          const response = await getAllUsers(1, 100, "teacher");
          setTeachers(response.data);
        } catch (error) {
          console.error("Failed to fetch teachers", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchTeachers();
  }, [isAdmin, open]);

  // Set initial form values when editing an existing course
  useEffect(() => {
    if (initialData) {
      reset({
        code: initialData.code,
        title: initialData.title,
        description: initialData.description || "",
        creditHours: initialData.creditHours,
        teacher:
          typeof initialData.teacher === "object"
            ? initialData.teacher._id
            : initialData.teacher || "",
      });
    } else {
      // Reset form when adding a new course
      reset({
        code: "",
        title: "",
        description: "",
        creditHours: 3,
        teacher: "",
      });
    }
  }, [initialData, reset, open]);

  const processSubmit = (data: CourseFormData) => {
    onSubmit(data);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {initialData ? "Edit Course" : "Add New Course"}
      </DialogTitle>
      <DialogContent>
        <Box
          component="form"
          noValidate
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 2,
            mt: 1,
          }}
        >
          <Controller
            control={control}
            name="code"
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Course Code"
                error={!!errors.code}
                helperText={errors.code?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="title"
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Course Title"
                error={!!errors.title}
                helperText={errors.title?.message}
                required
              />
            )}
          />

          <Controller
            control={control}
            name="creditHours"
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Credit Hours"
                type="number"
                error={!!errors.creditHours}
                helperText={errors.creditHours?.message}
                required
                // Convert string value to number and validate min
                onChange={(e) => {
                  const value = Number(e.target.value);
                  if (value >= 1) {
                    field.onChange(value);
                  }
                }}
              />
            )}
          />

          {isAdmin && (
            <Controller
              control={control}
              name="teacher"
              render={({ field }) => (
                <FormControl fullWidth error={!!errors.teacher}>
                  <InputLabel>Teacher</InputLabel>
                  <Select {...field} label="Teacher" disabled={loading}>
                    <MenuItem value="">None</MenuItem>
                    {teachers.map((teacher) => (
                      <MenuItem key={teacher._id} value={teacher._id}>
                        {teacher.fullname}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.teacher && (
                    <FormHelperText>{errors.teacher.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
          )}

          <Controller
            control={control}
            name="description"
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Description"
                multiline
                rows={4}
                sx={{ gridColumn: "span 2" }}
                error={!!errors.description}
                helperText={errors.description?.message}
                required
              />
            )}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={handleSubmit(processSubmit)}
          variant="contained"
          color="primary"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CourseForm;
