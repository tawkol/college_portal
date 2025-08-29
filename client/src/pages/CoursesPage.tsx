import { useEffect, useState } from "react";
import {
  Typography,
  Box,
  Button,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import { Add as AddIcon, Edit as EditIcon } from "@mui/icons-material";
import { useAppSelector } from "../hooks/useRedux";
import MainLayout from "../layouts/MainLayout";
import DataTable from "../components/common/DataTable";
import Loading from "../components/common/Loading";
import ErrorView from "../components/common/ErrorView";
import CourseForm from "../components/courses/CourseForm";
import {
  getAllCourses,
  createCourse,
  updateCourse,
} from "../services/courseService";
import type {
  Course,
  CourseCreateData,
  CourseUpdateData,
} from "../types/course";
import { Link } from "react-router-dom";

const CoursesPage = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentCourse, setCurrentCourse] = useState<Course | null>(null);
  const [submitLoading, setSubmitLoading] = useState(false);

  const loadCourses = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getAllCourses();
      setCourses(response.data.courses);
    } catch (err: any) {
      setError(err.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (course?: Course) => {
    setCurrentCourse(course || null);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setCurrentCourse(null);
  };

  const handleSubmit = async (data: CourseCreateData | CourseUpdateData) => {
    setSubmitLoading(true);

    try {
      if (currentCourse) {
        // Update existing course
        const updatedCourse = await updateCourse(
          currentCourse._id,
          data as CourseUpdateData
        );

        // Ensure we have valid course data before updating state
        if (updatedCourse?.data && updatedCourse.data._id) {
          setCourses((prevCourses) =>
            prevCourses.map((course) =>
              course._id === updatedCourse.data._id
                ? updatedCourse.data
                : course
            )
          );
        } else {
          console.error("Invalid response from updateCourse:", updatedCourse);
          throw new Error("Invalid course data returned from server");
        }
      } else {
        const newCourse = await createCourse(data as CourseCreateData);

        // Ensure we have valid course data before updating state
        if (newCourse?.data && newCourse.data._id) {
          setCourses((prevCourses) => [...prevCourses, newCourse.data]);
        } else {
          console.error("Invalid response from createCourse:", newCourse);
          throw new Error("Invalid course data returned from server");
        }
      }

      handleCloseDialog();
    } catch (err: any) {
      console.error("Error saving course:", err);
      setError(err.message || "Failed to save course");
    } finally {
      setSubmitLoading(false);
    }
  };

  useEffect(() => {
    document.title = "Courses - College Portal";
    loadCourses();
  }, []);

  console.log(courses);

  // Create formatted rows, ensuring we filter out any invalid courses
  const formattedRows = (courses || [])
    .filter((course): course is Course => {
      if (!course?._id) {
        console.warn("Course missing _id:", course);
        return false;
      }
      return true;
    })
    .map((course) => ({
      ...course,
      status: "active",
      actions: course._id,
    }));

  if (loading)
    return (
      <MainLayout>
        <Loading />
      </MainLayout>
    );

  if (error) {
    return (
      <MainLayout>
        <ErrorView message={error} onRetry={loadCourses} />
      </MainLayout>
    );
  }

  // Functions for rendering table cells
  const renderStatusCell = (value: string) => (
    <Chip
      label={value}
      color={value === "active" ? "success" : "default"}
      size="small"
      variant="outlined"
    />
  );

  const renderActionCell = (row: Course) => {
    // Safety check to ensure row has _id property
    if (!row?._id) {
      console.error("Invalid row data:", row);
      return null;
    }

    return (
      <Box sx={{ display: "flex", gap: 1 }}>
        <Button
          component={Link}
          to={`/courses/${row._id}`}
          size="small"
          variant="contained"
        >
          View
        </Button>
        {(user?.role === "teacher" || user?.role === "admin") && (
          <Tooltip title="Edit course">
            <IconButton
              size="small"
              onClick={() => handleOpenDialog(row)}
              color="primary"
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </Box>
    );
  };

  // Define columns with rendering functions
  const columns = [
    {
      id: "code",
      label: "Code",
      minWidth: 100,
    },
    {
      id: "title",
      label: "Course Name",
      minWidth: 200,
    },
    {
      id: "creditHours",
      label: "Credits",
      minWidth: 80,
      align: "center" as const,
    },
    {
      id: "status",
      label: "Status",
      minWidth: 100,
      format: renderStatusCell,
    },
    {
      id: "actions",
      label: "Actions",
      minWidth: 120,
      format: (value: string) => {
        // Find the course using the ID stored in 'actions' field
        const course = courses.find((c) => c._id === value);
        return course ? renderActionCell(course) : null;
      },
    },
  ];

  return (
    <MainLayout>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Typography variant="h4" component="h1">
          Courses
        </Typography>
        {(user?.role === "teacher" || user?.role === "admin") && (
          <Button
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            Add New Course
          </Button>
        )}
      </Box>
      <DataTable
        columns={columns}
        rows={formattedRows}
        emptyMessage="No courses available"
      />

      {/* Course Form Dialog using the new component */}
      <CourseForm
        open={dialogOpen}
        onClose={handleCloseDialog}
        onSubmit={handleSubmit}
        initialData={currentCourse}
        isSubmitting={submitLoading}
      />
    </MainLayout>
  );
};

export default CoursesPage;
