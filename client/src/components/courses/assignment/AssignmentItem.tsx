import React from "react";
import {
  ListItem,
  Box,
  IconButton,
  Typography,
  Chip,
  Tooltip,
} from "@mui/material";
import {
  Delete as DeleteIcon,
  Assignment as AssignmentIcon,
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";
import type { Assignment } from "../../../types/assignment";

interface AssignmentItemProps {
  assignment: Assignment;
  isTeacherOrAdmin: boolean;
  onDelete: (assignment: Assignment) => void;
  onView: (assignment: Assignment) => void;
}

const AssignmentItem: React.FC<AssignmentItemProps> = ({
  assignment,
  isTeacherOrAdmin,
  onDelete,
  onView,
}) => {
  return (
    <ListItem
      sx={{
        borderRadius: 1,
        mb: 1,
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      <Box sx={{ flexGrow: 1 }}>
        {/* Primary content */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
          }}
          onClick={() => onView(assignment)}
        >
          <AssignmentIcon sx={{ mr: 1 }} fontSize="small" color="primary" />
          <Typography variant="subtitle1">{assignment.title}</Typography>
        </Box>

        {/* Secondary content - not using ListItemText.secondary to avoid p nesting */}
        <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
          <CalendarIcon sx={{ mr: 0.5, fontSize: "0.875rem" }} color="action" />
          <Box component="span" sx={{ typography: "body2" }}>
            Due: {new Date(assignment.dueDate || "").toLocaleDateString()}
          </Box>
          <Chip
            size="small"
            label={`${assignment.totalMarks} marks`}
            color="secondary"
            variant="outlined"
            sx={{ ml: 1.5 }}
          />
        </Box>
      </Box>

      {isTeacherOrAdmin && (
        <Box sx={{ ml: "auto" }}>
          <Tooltip title="Delete assignment">
            <IconButton
              color="error"
              edge="end"
              aria-label="delete"
              onClick={() => onDelete(assignment)}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </Box>
      )}
    </ListItem>
  );
};

export default AssignmentItem;
