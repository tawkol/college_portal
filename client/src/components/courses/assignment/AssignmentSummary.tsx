import React from "react";
import { Box, Typography, Chip, Divider } from "@mui/material";

interface AssignmentSummaryProps {
  title: string;
  totalMarks: number;
  dueDate: Date;
  published: boolean;
}

const AssignmentSummary: React.FC<AssignmentSummaryProps> = ({
  title,
  totalMarks,
  dueDate,
  published,
}) => {
  return (
    <>
      {/* Assignment Summary Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          bgcolor: "primary.light",
          color: "primary.contrastText",
          p: 2,
          borderRadius: 1,
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ mb: 1 }}>
            {title || "New Assignment"}
          </Typography>
          <Typography variant="body2">
            Due Date: {dueDate?.toLocaleDateString() || "Not set"}
          </Typography>
        </Box>
        <Box>
          <Typography variant="h6">Total Marks: {totalMarks}</Typography>
        </Box>
      </Box>

      {/* Assignment Preview/Summary Section */}
      <Box sx={{ mt: 3, p: 2, bgcolor: "grey.50", borderRadius: 1 }}>
        <Typography variant="h6" gutterBottom>
          Assignment Summary
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
          <Chip
            label={`${totalMarks} Total Marks`}
            color="secondary"
            size="small"
          />
          <Chip
            label={published ? "Published" : "Draft"}
            color={published ? "success" : "default"}
            size="small"
          />
        </Box>

        <Divider sx={{ my: 1 }} />

        <Typography variant="caption" color="text.secondary">
          This assignment will be {published ? "published" : "saved as a draft"}{" "}
          and can be edited later.
        </Typography>
      </Box>
    </>
  );
};

export default AssignmentSummary;
