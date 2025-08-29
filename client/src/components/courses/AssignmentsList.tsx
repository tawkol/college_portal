import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Typography,
  Box,
  Button,
  Divider,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Loading from "../common/Loading";
import ErrorView from "../common/ErrorView";
import type { Assignment } from "../../types/assignment";
import {
  createAssignment,
  deleteAssignment,
} from "../../services/assignmentService";

// Import our new components
import AssignmentItem from "./assignment/AssignmentItem";
import AssignmentForm from "./assignment/AssignmentForm";
import AssignmentSummary from "./assignment/AssignmentSummary";
import {
  assignmentSchema,
  defaultAssignmentFormValues,
} from "./assignment/assignmentSchema";
import type { AssignmentFormValues } from "./assignment/assignmentSchema";
import DeleteConfirmationDialog from "../common/DeleteConfirmationDialog";

interface AssignmentsListProps {
  courseId: string;
  assignments: Assignment[];
  loading: boolean;
  error: string | null;
  isTeacherOrAdmin: boolean;
  onRefresh: () => void;
}

const AssignmentsList: React.FC<AssignmentsListProps> = ({
  courseId,
  assignments,
  loading,
  error,
  isTeacherOrAdmin,
  onRefresh,
}) => {
  const navigate = useNavigate();

  // Dialog states
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [assignmentToDelete, setAssignmentToDelete] =
    useState<Assignment | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Form setup
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<AssignmentFormValues>({
    resolver: zodResolver(assignmentSchema),
    defaultValues: defaultAssignmentFormValues,
  });

  // Watch form values for the summary component
  const title = watch("title");
  const totalMarks = watch("totalMarks");
  const dueDate = watch("dueDate");
  const published = watch("published");

  // Handle creating a new assignment
  const handleCreateAssignment = async (data: AssignmentFormValues) => {
    setCreateLoading(true);
    try {
      const assignmentData: any = {
        title: data.title,
        description: data.description || "",
        courseId: courseId, // Server expects courseId
        dueDate: data.dueDate.toISOString(),
        totalMarks: data.totalMarks,
      };

      await createAssignment(assignmentData);
      setCreateDialogOpen(false);
      reset();
      onRefresh();
    } catch (error: any) {
      console.error("Failed to create assignment:", error);
      // Show the error message to the user
      alert(
        error.response?.data?.message ||
          "Failed to create assignment. Please try again."
      );
    } finally {
      setCreateLoading(false);
    }
  };

  // Handle opening delete confirmation dialog
  const handleOpenDeleteDialog = (assignment: Assignment) => {
    setAssignmentToDelete(assignment);
    setDeleteDialogOpen(true);
  };

  // Handle deleting an assignment
  const handleDeleteAssignment = async () => {
    if (!assignmentToDelete) return;

    setDeleteLoading(true);
    try {
      await deleteAssignment(assignmentToDelete._id);
      setDeleteDialogOpen(false);
      setAssignmentToDelete(null);
      onRefresh();
    } catch (error: any) {
      console.error("Failed to delete assignment:", error);
      alert(
        error.response?.data?.message ||
          "Failed to delete assignment. Please try again."
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  // Navigate to assignment details
  const handleViewAssignment = (assignment: Assignment) => {
    navigate(`/assignments/${assignment._id}`);
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={onRefresh} />;
  }

  return (
    <Box>

      {/* Assignment List */}
      {assignments.length === 0 ? (
        <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
          No assignments available for this course.
          {isTeacherOrAdmin && " Click the button below to add an assignment."}
        </Typography>
      ) : (
        <Box>
          {assignments.map((assignment) => (
            <AssignmentItem
              key={assignment._id}
              assignment={assignment}
              isTeacherOrAdmin={isTeacherOrAdmin}
              onDelete={handleOpenDeleteDialog}
              onView={handleViewAssignment}
            />
          ))}
        </Box>
      )}

      {isTeacherOrAdmin && (
        <Button
          id="add-assignment-btn"
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{ mt: 2 }}
          onClick={() => setCreateDialogOpen(true)}
        >
          Add Assignment
        </Button>
      )}

      {/* Create Assignment Dialog */}
      <Dialog
        open={createDialogOpen}
        onClose={() => !createLoading && setCreateDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Create New Assignment</DialogTitle>
        <form onSubmit={handleSubmit(handleCreateAssignment)}>
          <DialogContent>
            {/* Assignment Summary Component */}
            <AssignmentSummary
              title={title}
              totalMarks={totalMarks || 0}
              dueDate={dueDate}
              published={published || false}
            />

            {/* Assignment Form Component */}
            <AssignmentForm control={control} errors={errors} />
          </DialogContent>
          <DialogActions>
            <Button
              onClick={() => setCreateDialogOpen(false)}
              disabled={createLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={createLoading}
            >
              {createLoading ? "Creating..." : "Create Assignment"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <DeleteConfirmationDialog
        open={deleteDialogOpen}
        dialogTitle="Delete Assignment"
        itemTitle={assignmentToDelete?.title}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDeleteAssignment}
        isDeleting={deleteLoading}
      />
    </Box>
  );
};

export default AssignmentsList;
