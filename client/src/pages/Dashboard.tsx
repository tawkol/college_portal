import { useEffect } from "react";
import { Typography, Box, Container } from "@mui/material";
import { useAppSelector } from "../hooks/useRedux";
import InfoCard from "../components/common/InfoCard";
import MainLayout from "../layouts/MainLayout";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAppSelector((state) => state.auth);

  useEffect(() => {
    document.title = "Dashboard - College Portal";
  }, []);

  return (
    <MainLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome, {user?.fullname}
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {user?.role === "student" && "Student Dashboard"}
          {user?.role === "teacher" && "Teacher Dashboard"}
          {user?.role === "admin" && "Admin Dashboard"}
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
        }}
      >
        <Box sx={{ width: { xs: "100%", md: "30%" }, minWidth: "280px" }}>
          <InfoCard
            title="My Courses"
            content={
              <Box>
                <Typography variant="subtitle1">View and manage your courses.</Typography>
                <Link to="/courses" style={{ textDecoration: "none" }}>
                  View all courses
                </Link>
              </Box>
            }
          />
        </Box>

        {user?.role === "admin" && (
          <Box sx={{ width: { xs: "100%", md: "30%" }, minWidth: "280px" }}>
            <InfoCard
              title="User Management"
              content={
                <Box>
                  <Typography variant="subtitle1">
                    Manage all users in the system.
                  </Typography>
                  <Link to="/users" style={{ textDecoration: "none" }}>
                    View all users
                  </Link>
                </Box>
              }
            />
          </Box>
        )}

        <Box sx={{ width: { xs: "100%", md: "30%" }, minWidth: "280px" }}>
          <InfoCard
            title="My Profile"
            content={
              <Box>
                <Typography variant="subtitle1">
                  Update your personal information.
                </Typography>
                <Link to="/profile" style={{ textDecoration: "none" }}>
                  View profile
                </Link>
              </Box>
            }
          />
        </Box>
      </Box>
    </MainLayout>
  );
};

export default Dashboard;
