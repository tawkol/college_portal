import { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Switch,
  FormControlLabel,
  Divider,
  List,
  ListItem,
  ListItemText,
  FormGroup,
  Button,
  Alert,
} from "@mui/material";
import MainLayout from "../layouts/MainLayout";
import { useAppSelector } from "../hooks/useRedux";

const Settings = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleDarkModeToggle = () => {
    setDarkMode(!darkMode);
  };

  const handleEmailNotificationsToggle = () => {
    setEmailNotifications(!emailNotifications);
  };

  const handleSaveSettings = () => {
    // This would typically save to backend or localStorage
    console.log("Saving settings:", {
      darkMode,
      emailNotifications,
    });

    // Show success message
    setSaveSuccess(true);

    // Hide success message after 3 seconds
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  return (
    <MainLayout>
      <Typography variant="h4" component="h1" gutterBottom>
        Settings
      </Typography>

      {saveSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Settings saved successfully!
        </Alert>
      )}

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Appearance
        </Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Switch checked={darkMode} onChange={handleDarkModeToggle} />
            }
            label="Dark Mode"
          />
        </FormGroup>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Notifications
        </Typography>
        <FormGroup>
          <FormControlLabel
            control={
              <Switch
                checked={emailNotifications}
                onChange={handleEmailNotificationsToggle}
              />
            }
            label="Email Notifications"
          />
        </FormGroup>
      </Paper>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Account Information
        </Typography>
        <List>
          <ListItem>
            <ListItemText primary="Username" secondary={user?.username} />
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemText primary="Email" secondary={user?.email} />
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemText
              primary="Role"
              secondary={
                user?.role
                  ? user?.role.charAt(0).toUpperCase() + user?.role.slice(1)
                  : "N/A"
              }
            />
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemText
              primary="Member Since"
              secondary={new Date(user?.createdAt || "").toLocaleDateString()}
            />
          </ListItem>
        </List>
      </Paper>

      <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleSaveSettings}
        >
          Save Settings
        </Button>
      </Box>
    </MainLayout>
  );
};

export default Settings;
