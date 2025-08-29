import { useState, useEffect } from "react";
import { Box, Typography, Tab, Tabs, Divider } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import MainLayout from "../layouts/MainLayout";
import Loading from "../components/common/Loading";
import ErrorView from "../components/common/ErrorView";
import FormControl from "../components/common/FormControl";
import { updateProfile, getProfile } from "../store/authSlice";
import {
  profileUpdateSchema,
  passwordChangeSchema,
} from "../utils/validationSchemas";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel = (props: TabPanelProps) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`profile-tabpanel-${index}`}
      aria-labelledby={`profile-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
};

const Profile = () => {
  const dispatch = useAppDispatch();
  const { user, isLoading, error } = useAppSelector((state) => state.auth);
  const [tabValue, setTabValue] = useState(0);
  const [updateSuccess, setUpdateSuccess] = useState<string | null>(null);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      dispatch(getProfile());
    }
  }, [dispatch, user]);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    setUpdateSuccess(null);
    setUpdateError(null);
    setPasswordError(null);
    setPasswordSuccess(null);
  };

  const handleUpdateProfile = async (data: any) => {
    setUpdateError(null);
    setUpdateSuccess(null);

    try {
      await dispatch(updateProfile(data)).unwrap();
      setUpdateSuccess("Profile updated successfully!");
    } catch (err: any) {
      setUpdateError(err.message || "Failed to update profile");
    }
  };

  const handleChangePassword = async (data: any) => {
    setPasswordError(null);
    setPasswordSuccess(null);

    try {
      // This is just a placeholder, you would need to implement this
      // The API endpoint for password change
      console.log("Change password data:", data);

      setPasswordSuccess("Password changed successfully!");

      // Reset the form - you might want to handle this differently
    } catch (err: any) {
      setPasswordError(err.message || "Failed to change password");
    }
  };

  if (isLoading)
    return (
      <MainLayout>
        <Loading />
      </MainLayout>
    );

  if (error) {
    return (
      <MainLayout>
        <ErrorView message={error} />
      </MainLayout>
    );
  }

  if (!user) {
    return (
      <MainLayout>
        <ErrorView message="Unable to load profile" />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Typography variant="h4" component="h1" gutterBottom>
        My Profile
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="profile tabs"
        >
          <Tab label="Profile Information" />
          <Tab label="Change Password" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <FormControl
          title="Update Profile"
          schema={profileUpdateSchema}
          defaultValues={{
            fullname: user.fullname,
            username: user.username,
            email: user.email,
          }}
          onSubmit={handleUpdateProfile}
          fields={[
            { name: "fullname", label: "Full Name", required: true },
            { name: "username", label: "Username", required: true },
            { name: "email", label: "Email", type: "email", required: true },
          ]}
          submitText="Save Changes"
          error={updateError}
          successMessage={updateSuccess}
        />

        <Divider sx={{ my: 4 }} />

        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Account Information
          </Typography>
          <Typography variant="body1">
            <strong>Role:</strong>{" "}
            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </Typography>
          <Typography variant="body1">
            <strong>Member Since:</strong>{" "}
            {new Date(user.createdAt).toLocaleDateString()}
          </Typography>
        </Box>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <FormControl
          title="Change Password"
          schema={passwordChangeSchema}
          defaultValues={{
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
          }}
          onSubmit={handleChangePassword}
          fields={[
            {
              name: "currentPassword",
              label: "Current Password",
              type: "password",
              required: true,
            },
            {
              name: "newPassword",
              label: "New Password",
              type: "password",
              required: true,
            },
            {
              name: "confirmPassword",
              label: "Confirm New Password",
              type: "password",
              required: true,
            },
          ]}
          submitText="Change Password"
          error={passwordError}
          successMessage={passwordSuccess}
        />
      </TabPanel>
    </MainLayout>
  );
};

export default Profile;
