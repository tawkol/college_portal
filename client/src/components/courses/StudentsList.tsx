import { useState, useEffect } from "react";
import {
  Typography,
  Box,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Divider,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import {
  PersonAdd as PersonAddIcon,
  PersonRemove as PersonRemoveIcon,
} from "@mui/icons-material";
import { enrollStudent, unenrollStudent } from "../../services/courseService";
import { getAllUsers } from "../../services/authService";
import type { User } from "../../types/auth";
import type { Course } from "../../types/course";

interface StudentsListProps {
  course: Course;
  isTeacherOrAdmin: boolean;
  onCourseUpdate: (updatedCourse: Course) => void;
}

const StudentsList = ({
  course,
  isTeacherOrAdmin,
  onCourseUpdate,
}: StudentsListProps) => {
  // Students list state
  const [availableStudents, setAvailableStudents] = useState<User[]>([]);
  const [loadingStudents, setLoadingStudents] = useState(false);
  const [studentsError, setStudentsError] = useState<string | null>(null);

  // Enrollment dialog state
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [enrollmentError, setEnrollmentError] = useState<string | null>(null);
  const [enrollmentLoading, setEnrollmentLoading] = useState(false);

  // Load available students
  useEffect(() => {
    if (enrollDialogOpen && isTeacherOrAdmin) {
      fetchAvailableStudents();
    }
  }, [enrollDialogOpen, isTeacherOrAdmin]);

  const fetchAvailableStudents = async () => {
    setLoadingStudents(true);
    setStudentsError(null);
    try {
      const response = await getAllUsers(1, 100, "student");

      // Filter out already enrolled students
      let enrolledIds: string[] = [];

      if (course.students) {
        if (Array.isArray(course.students)) {
          enrolledIds = course.students.map((student) =>
            typeof student === "object" ? student._id : student
          );
        }
      }

      const availableStudents = response.data.filter(
        (student) => !enrolledIds.includes(student._id)
      );

      setAvailableStudents(availableStudents);
    } catch (err: any) {
      setStudentsError(err.message || "Failed to load students");
      console.error("Failed to load students:", err);
    } finally {
      setLoadingStudents(false);
    }
  };

  // Handle student enrollment
  const handleEnrollStudent = async () => {
    if (!course._id || !selectedStudentId) return;

    setEnrollmentLoading(true);
    setEnrollmentError(null);

    try {
      const response = await enrollStudent(course._id, selectedStudentId);

      // Update the course data with the newly enrolled student
      onCourseUpdate(response.data);
      setSelectedStudentId("");
      setEnrollDialogOpen(false);
    } catch (err: any) {
      setEnrollmentError(err.message || "Failed to enroll student");
    } finally {
      setEnrollmentLoading(false);
    }
  };

  // Handle student unenrollment
  const handleUnenrollStudent = async (studentId: string) => {
    if (!course._id || !studentId) return;

    try {
      const response = await unenrollStudent(course._id, studentId);
      // Update the course with the student removed
      onCourseUpdate(response.data);
    } catch (err: any) {
      console.error("Failed to unenroll student:", err);
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h6">
          Students (
          {course.students && Array.isArray(course.students)
            ? course.students.length
            : 0}
          )
        </Typography>

        {isTeacherOrAdmin && (
          <Button
            size="small"
            startIcon={<PersonAddIcon />}
            onClick={() => setEnrollDialogOpen(true)}
          >
            Enroll
          </Button>
        )}
      </Box>

      <Divider sx={{ mb: 2 }} />

      {course.students &&
      Array.isArray(course.students) &&
      course.students.length > 0 ? (
        <List dense>
          {course.students.map((student) => {
            const studentData =
              typeof student === "object"
                ? student
                : { _id: student, fullname: "Unknown Student" };

            return (
              <ListItem key={studentData._id}>
                <ListItemText
                  primary={studentData.fullname}
                  secondary={typeof student === "object" ? student.email : ""}
                />
                {isTeacherOrAdmin && (
                  <Box sx={{ ml: "auto" }}>
                    <IconButton
                      edge="end"
                      aria-label="unenroll"
                      onClick={() => handleUnenrollStudent(studentData._id)}
                    >
                      <PersonRemoveIcon fontSize="small" />
                    </IconButton>
                  </Box>
                )}
              </ListItem>
            );
          })}
        </List>
      ) : (
        <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
          No students enrolled
        </Typography>
      )}

      {/* Enroll Student Dialog */}
      <Dialog
        open={enrollDialogOpen}
        onClose={() => setEnrollDialogOpen(false)}
      >
        <DialogTitle>Enroll a Student</DialogTitle>
        <DialogContent sx={{ minWidth: 300, pt: 2 }}>
          {enrollmentError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {enrollmentError}
            </Alert>
          )}

          {studentsError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {studentsError}
              <Button size="small" onClick={fetchAvailableStudents}>
                Retry
              </Button>
            </Alert>
          )}

          <FormControl fullWidth sx={{ mt: 1 }}>
            <InputLabel id="student-select-label">Student</InputLabel>
            <Select
              labelId="student-select-label"
              value={selectedStudentId}
              label="Student"
              onChange={(e) => setSelectedStudentId(e.target.value)}
              disabled={loadingStudents || enrollmentLoading}
            >
              {availableStudents.map((student) => (
                <MenuItem key={student._id} value={student._id}>
                  {student.fullname} ({student.email})
                </MenuItem>
              ))}
              {availableStudents.length === 0 && !loadingStudents && (
                <MenuItem disabled value="">
                  No available students
                </MenuItem>
              )}
              {loadingStudents && (
                <MenuItem disabled value="">
                  Loading students...
                </MenuItem>
              )}
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEnrollDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleEnrollStudent}
            disabled={
              enrollmentLoading || loadingStudents || !selectedStudentId
            }
            variant="contained"
          >
            {enrollmentLoading ? "Enrolling..." : "Enroll"}
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default StudentsList;
