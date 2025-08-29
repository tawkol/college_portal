import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Typography, Box, Button, Chip, Paper, Tabs, Tab } from "@mui/material";
import { Delete as DeleteIcon, Add as AddIcon } from "@mui/icons-material";
import { useAppSelector } from "../hooks/useRedux";
import MainLayout from "../layouts/MainLayout";
import Loading from "../components/common/Loading";
import ErrorView from "../components/common/ErrorView";
import AssignmentsList from "../components/courses/AssignmentsList";
import StudentsList from "../components/courses/StudentsList";
import QuizzesList from "../components/courses/QuizzesList";
import AnnouncementsList from "../components/courses/AnnouncementsList";
import {
  getCourseById,
  deleteCourse,
  updateCourse,
} from "../services/courseService";
import type { Course, CourseUpdateData } from "../types/course";
import type { Assignment } from "../types/assignment";
import type { Quiz } from "../types/quiz";
import type { Announcement } from "../types/announcement";
import { getAssignmentsByCourse } from "../services/assignmentService";
import { getQuizzesByCourse } from "../services/quizService";
import { getAnnouncementsByCourse } from "../services/announcementService";
import CourseForm from "../components/courses/CourseForm";
import DeleteConfirmationDialog from "../components/common/DeleteConfirmationDialog";

const CourseDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Assignments state
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [assignmentsLoading, setAssignmentsLoading] = useState(false);
  const [assignmentError, setAssignmentError] = useState<string | null>(null);

  // Quizzes state
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [quizzesLoading, setQuizzesLoading] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);

  // Announcements state
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [announcementsLoading, setAnnouncementsLoading] = useState(false);
  const [announcementError, setAnnouncementError] = useState<string | null>(
    null
  );

  // Active tab state (0: Assignments, 1: Quizzes, 2: Announcements)
  const [activeTab, setActiveTab] = useState(0);

  // Edit course dialog state
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editLoading, setEditLoading] = useState(false);

  // Delete confirmation dialog
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadCourse = async () => {
    if (!id) return;

    setLoading(true);
    setError(null);
    try {
      const response = await getCourseById(id);
      setCourse(response.data);
      loadAssignments(id);
      loadQuizzes(id);
      loadAnnouncements(id);
    } catch (err: any) {
      setError(err.message || "Failed to load course details");
    } finally {
      setLoading(false);
    }
  };

  const loadAssignments = async (courseId: string) => {
    setAssignmentsLoading(true);
    setAssignmentError(null);
    try {
      const response = await getAssignmentsByCourse(courseId);
      setAssignments(response.data);
    } catch (err: any) {
      setAssignmentError(err.message || "Failed to load assignments");
      console.error("Failed to load assignments:", err);
    } finally {
      setAssignmentsLoading(false);
    }
  };

  const loadQuizzes = async (courseId: string) => {
    setQuizzesLoading(true);
    setQuizError(null);
    try {
      const response = await getQuizzesByCourse(courseId);
      setQuizzes(response);
    } catch (err: any) {
      setQuizError(err.message || "Failed to load quizzes");
      console.error("Failed to load quizzes:", err);
    } finally {
      setQuizzesLoading(false);
    }
  };

  const loadAnnouncements = async (courseId: string) => {
    setAnnouncementsLoading(true);
    setAnnouncementError(null);
    try {
      const response = await getAnnouncementsByCourse(courseId);
      setAnnouncements(response);
    } catch (err: any) {
      setAnnouncementError(err.message || "Failed to load announcements");
      console.error("Failed to load announcements:", err);
    } finally {
      setAnnouncementsLoading(false);
    }
  };

  useEffect(() => {
    loadCourse();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    if (course) {
      document.title = `${course.title} - College Portal`;
    }
  }, [course]);

  // Check if user is teacher of this course or an admin
  const isTeacherOrAdmin: boolean =
    user?.role === "admin" ||
    !!(
      user?.role === "teacher" &&
      course?.teacher &&
      ((typeof course.teacher === "object" &&
        course.teacher._id === user._id) ||
        (typeof course.teacher === "string" && course.teacher === user._id))
    );

  // Handle course update from child components
  const handleCourseUpdate = (updatedCourse: Course) => {
    setCourse(updatedCourse);
  };

  // Handle tab change
  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  // Handle course update
  const handleUpdateCourse = async (courseData: CourseUpdateData) => {
    if (!id) return;

    setEditLoading(true);
    try {
      const response = await updateCourse(id, courseData);
      setCourse(response.data);
      setEditDialogOpen(false);
    } catch (err: any) {
      setError(err.message || "Failed to update course");
    } finally {
      setEditLoading(false);
    }
  };

  // Handle course deletion
  const handleDeleteCourse = async () => {
    if (!id) return;

    setDeleteLoading(true);
    try {
      await deleteCourse(id);
      setDeleteDialogOpen(false);
      // Navigate back to courses list
      navigate("/courses");
    } catch (err: any) {
      setError(err.message || "Failed to delete course");
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <Loading />
      </MainLayout>
    );
  }

  if (error || !course) {
    return (
      <MainLayout>
        <ErrorView message={error || "Course not found"} onRetry={loadCourse} />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      {/* Course Header with Actions */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1">
            {course.title}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Code: {course.code}
          </Typography>
        </Box>

        {isTeacherOrAdmin && (
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="outlined"
              color="primary"
              onClick={() => setEditDialogOpen(true)}
            >
              Edit Course
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => setDeleteDialogOpen(true)}
            >
              Delete
            </Button>
          </Box>
        )}
      </Box>

      {/* Course Details */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 4,
        }}
      >
        {/* Left column - Course info and tabs content */}
        <Box sx={{ flex: { md: 2 } }}>
          {/* Course Info Card */}
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Course Description
            </Typography>
            <Typography sx={{ mb: 2 }}>
              {course.description || "No description provided."}
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" display="inline">
                Credit Hours:
              </Typography>{" "}
              <Chip
                label={course.creditHours}
                size="small"
                color="primary"
                variant="outlined"
              />
            </Box>

            <Box sx={{ mt: 1 }}>
              <Typography variant="subtitle2" display="inline">
                Instructor:
              </Typography>{" "}
              <Typography display="inline">
                {typeof course.teacher === "object"
                  ? `${course.teacher.fullname || "Unknown"} (${
                      course.teacher.email
                    })`
                  : "Unknown"}
              </Typography>
            </Box>
          </Paper>

          {/* Tabs for Assignments, Quizzes, and Announcements */}
          <Paper sx={{ mb: 4 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 2,
                borderBottom: 1,
                borderColor: "divider",
                px: 2,
                pt: 2,
              }}
            >
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="standard"
                indicatorColor="primary"
                textColor="primary"
                sx={{ flexGrow: 1 }}
              >
                <Tab label="Assignments" />
                <Tab label="Quizzes" />
                <Tab label="Announcements" />
              </Tabs>
            </Box>

            {/* Tab Content */}
            <Box sx={{ p: 2 }}>
              {/* Assignments Tab */}
              {activeTab === 0 && (
                <AssignmentsList
                  courseId={id || ""}
                  assignments={assignments}
                  loading={assignmentsLoading}
                  error={assignmentError}
                  isTeacherOrAdmin={isTeacherOrAdmin}
                  onRefresh={() => id && loadAssignments(id)}
                />
              )}

              {/* Quizzes Tab */}
              {activeTab === 1 && (
                <QuizzesList
                  courseId={id || ""}
                  quizzes={quizzes}
                  loading={quizzesLoading}
                  error={quizError}
                  isTeacherOrAdmin={isTeacherOrAdmin}
                  onRefresh={() => id && loadQuizzes(id)}
                />
              )}

              {/* Announcements Tab */}
              {activeTab === 2 && (
                <AnnouncementsList
                  courseId={id || ""}
                  announcements={announcements}
                  loading={announcementsLoading}
                  error={announcementError}
                  isTeacherOrAdmin={isTeacherOrAdmin}
                  onRefresh={() => id && loadAnnouncements(id)}
                  currentUserId={user?._id || ""}
                />
              )}
            </Box>
          </Paper>
        </Box>

        {/* Right column - Students - Now using the StudentsList component */}
        <Box sx={{ flex: { md: 1 } }}>
          <StudentsList
            course={course}
            isTeacherOrAdmin={isTeacherOrAdmin}
            onCourseUpdate={handleCourseUpdate}
          />
        </Box>
      </Box>

      {/* Edit Course Dialog */}
      {course && (
        <CourseForm
          open={editDialogOpen}
          onClose={() => setEditDialogOpen(false)}
          onSubmit={handleUpdateCourse}
          initialData={course}
          isSubmitting={editLoading}
        />
      )}

      {/* Delete Course Confirmation Dialog */}
      <DeleteConfirmationDialog
        open={deleteDialogOpen}
        dialogTitle="Delete Course"
        itemTitle={course.title}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteCourse}
        isDeleting={deleteLoading}
      />
    </MainLayout>
  );
};

export default CourseDetailsPage;
