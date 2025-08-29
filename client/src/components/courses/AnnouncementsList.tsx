import { useState } from "react";
import {
  Typography,
  Box,
  Paper,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
} from "@mui/icons-material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Loading from "../common/Loading";
import ErrorView from "../common/ErrorView";
import type {
  Announcement,
  CreateAnnouncementDto,
  AnnouncementPriority,
} from "../../types/announcement";
import {
  createAnnouncement,
  deleteAnnouncement,
  markAnnouncementAsRead,
} from "../../services/announcementService";

// Form validation schema
const announcementSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),
  content: z.string().min(1, "Content is required"),
  priority: z.enum(["low", "medium", "high"]),
  published: z.boolean(),
  expiresAt: z.date().nullable().optional(),
});

type AnnouncementFormValues = z.infer<typeof announcementSchema>;

interface AnnouncementsListProps {
  courseId: string;
  announcements: Announcement[];
  loading: boolean;
  error: string | null;
  isTeacherOrAdmin: boolean;
  onRefresh: () => void;
  currentUserId: string;
}

const AnnouncementsList = ({
  courseId,
  announcements,
  loading,
  error,
  isTeacherOrAdmin,
  onRefresh,
  currentUserId,
}: AnnouncementsListProps) => {
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [announcementToDelete, setAnnouncementToDelete] =
    useState<Announcement | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [expandedAnnouncement, setExpandedAnnouncement] = useState<
    string | null
  >(null);

  // Form setup
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AnnouncementFormValues>({
    resolver: zodResolver(announcementSchema),
    defaultValues: {
      title: "",
      content: "",
      priority: "medium",
      published: true,
      expiresAt: null,
    },
  });

  // Handle creating a new announcement
  const handleCreateAnnouncement = async (data: AnnouncementFormValues) => {
    setCreateLoading(true);
    try {
      const announcementData: CreateAnnouncementDto = {
        ...data,
        course: courseId,
      };
      await createAnnouncement(announcementData);
      setCreateDialogOpen(false);
      reset();
      onRefresh();
    } catch (error) {
      console.error("Failed to create announcement:", error);
    } finally {
      setCreateLoading(false);
    }
  };

  // Handle opening delete confirmation dialog
  const handleOpenDeleteDialog = (announcement: Announcement) => {
    setAnnouncementToDelete(announcement);
    setDeleteDialogOpen(true);
  };

  // Handle deleting an announcement
  const handleDeleteAnnouncement = async () => {
    if (!announcementToDelete) return;

    setDeleteLoading(true);
    try {
      await deleteAnnouncement(announcementToDelete._id);
      setDeleteDialogOpen(false);
      setAnnouncementToDelete(null);
      onRefresh();
    } catch (error) {
      console.error("Failed to delete announcement:", error);
    } finally {
      setDeleteLoading(false);
    }
  };

  // Handle marking an announcement as read
  const handleMarkAsRead = async (announcementId: string) => {
    try {
      await markAnnouncementAsRead(announcementId);
      // Optionally refresh the list to update the read status
      onRefresh();
    } catch (error) {
      console.error("Failed to mark announcement as read:", error);
    }
  };

  // Toggle expanded view of an announcement
  const toggleAnnouncementExpand = (announcementId: string) => {
    setExpandedAnnouncement(
      expandedAnnouncement === announcementId ? null : announcementId
    );

    // Mark as read when expanding
    if (expandedAnnouncement !== announcementId) {
      handleMarkAsRead(announcementId);
    }
  };

  // Helper to check if user has read the announcement
  const hasUserReadAnnouncement = (announcement: Announcement) => {
    return announcement.readBy.some(
      (readRecord) =>
        (typeof readRecord.user === "string" &&
          readRecord.user === currentUserId) ||
        (typeof readRecord.user === "object" &&
          readRecord.user._id === currentUserId)
    );
  };

  // Helper to get priority color
  const getPriorityColor = (priority: AnnouncementPriority) => {
    switch (priority) {
      case "high":
        return "error";
      case "medium":
        return "warning";
      default:
        return "info";
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorView message={error} onRetry={onRefresh} />;
  }

  return (
    <Box>
      {announcements.length === 0 ? (
        <Typography variant="body1" color="text.secondary" sx={{ py: 2 }}>
          No announcements available for this course.
          {isTeacherOrAdmin &&
            " Click the button below to post an announcement."}
        </Typography>
      ) : (
        <Box>
          {announcements.map((announcement) => {
            const isExpanded = expandedAnnouncement === announcement._id;
            const hasRead = hasUserReadAnnouncement(announcement);

            return (
              <Paper
                key={announcement._id}
                sx={{
                  p: 2,
                  mb: 2,
                  borderLeft: 4,
                  borderColor:
                    announcement.priority === "high"
                      ? "error.main"
                      : announcement.priority === "medium"
                      ? "warning.main"
                      : "info.main",
                  position: "relative",
                  bgcolor: hasRead ? "inherit" : "rgba(25, 118, 210, 0.04)",
                }}
              >
                {!hasRead && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      bgcolor: "primary.main",
                    }}
                  />
                )}

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <Typography variant="h6">{announcement.title}</Typography>
                  {isTeacherOrAdmin && (
                    <Box>
                      <IconButton size="small" color="primary">
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleOpenDeleteDialog(announcement)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  )}
                </Box>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 1 }}
                >
                  Posted by{" "}
                  {typeof announcement.author === "object"
                    ? announcement.author.fullname || announcement.author.email
                    : "Unknown"}{" "}
                  on {new Date(announcement.createdAt).toLocaleDateString()}
                </Typography>

                <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
                  {isExpanded
                    ? announcement.content
                    : announcement.content.length > 150
                    ? `${announcement.content.substring(0, 150)}...`
                    : announcement.content}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mt: 2,
                  }}
                >
                  <Box>
                    <Chip
                      size="small"
                      label={`Priority: ${announcement.priority}`}
                      color={getPriorityColor(announcement.priority)}
                      sx={{ mr: 1 }}
                    />
                    {announcement.expiresAt && (
                      <Chip
                        size="small"
                        label={`Expires: ${new Date(
                          announcement.expiresAt
                        ).toLocaleDateString()}`}
                      />
                    )}
                  </Box>

                  {announcement.content.length > 150 && (
                    <Button
                      size="small"
                      onClick={() => toggleAnnouncementExpand(announcement._id)}
                    >
                      {isExpanded ? "Show Less" : "Read More"}
                    </Button>
                  )}
                </Box>
              </Paper>
            );
          })}
        </Box>
      )}

      {isTeacherOrAdmin && (
        <Button
          id="add-announcement-btn"
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{ mt: 2 }}
          onClick={() => setCreateDialogOpen(true)}
        >
          Post Announcement
        </Button>
      )}

      {/* Create Announcement Dialog */}
      <Dialog
        open={createDialogOpen}
        onClose={() => !createLoading && setCreateDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Post New Announcement</DialogTitle>
        <form onSubmit={handleSubmit(handleCreateAnnouncement)}>
          <DialogContent>
            <Box sx={{ mt: 1 }}>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Announcement Title"
                    fullWidth
                    margin="normal"
                    error={!!errors.title}
                    helperText={errors.title?.message}
                  />
                )}
              />

              <Controller
                name="content"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Content"
                    fullWidth
                    multiline
                    rows={6}
                    margin="normal"
                    error={!!errors.content}
                    helperText={errors.content?.message}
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
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <FormControl fullWidth>
                      <InputLabel>Priority</InputLabel>
                      <Select {...field} label="Priority">
                        <MenuItem value="low">Low</MenuItem>
                        <MenuItem value="medium">Medium</MenuItem>
                        <MenuItem value="high">High</MenuItem>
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

                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <Controller
                    name="expiresAt"
                    control={control}
                    render={({ field }) => (
                      <DateTimePicker
                        label="Expires At (Optional)"
                        value={field.value}
                        onChange={field.onChange}
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            error: !!errors.expiresAt,
                            helperText: errors.expiresAt?.message,
                          },
                        }}
                      />
                    )}
                  />
                </LocalizationProvider>
              </Box>
            </Box>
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
              {createLoading ? "Posting..." : "Post Announcement"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => !deleteLoading && setDeleteDialogOpen(false)}
      >
        <DialogTitle>Delete Announcement</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{announcementToDelete?.title}"?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            disabled={deleteLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteAnnouncement}
            color="error"
            variant="contained"
            disabled={deleteLoading}
          >
            {deleteLoading ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AnnouncementsList;
