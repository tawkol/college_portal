import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";

interface DeleteConfirmationDialogProps {
  open: boolean;
  dialogTitle: string;
  itemTitle?: string;
  message?: string;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

const DeleteConfirmationDialog: React.FC<DeleteConfirmationDialogProps> = ({
  open,
  dialogTitle,
  itemTitle,
  message,
  onClose,
  onConfirm,
  isDeleting,
}) => {
  const handleClose = !isDeleting ? onClose : undefined;

  const defaultMessage = itemTitle
    ? `Are you sure you want to delete "${itemTitle}"? This action cannot be undone.`
    : "Are you sure you want to delete this item? This action cannot be undone.";

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="delete-dialog-title"
    >
      <DialogTitle id="delete-dialog-title">{dialogTitle}</DialogTitle>
      <DialogContent>
        <Box component="div">
          <Typography variant="body1">{message || defaultMessage}</Typography>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isDeleting}>
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          color="error"
          variant="contained"
          disabled={isDeleting}
          autoFocus
        >
          {isDeleting ? "Deleting..." : "Delete"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirmationDialog;
