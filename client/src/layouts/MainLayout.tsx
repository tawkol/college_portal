import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Tooltip,
  Drawer,
  List,
  ListItemButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  School as SchoolIcon,
  People as PeopleIcon,
  Person as PersonIcon,
  ExitToApp as LogoutIcon,
  Settings as SettingsIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { logout } from "../store/authSlice";

interface MainLayoutProps {
  children: React.ReactNode;
}

// Mobile navigation drawer component
interface MobileDrawerProps {
  isAuthenticated: boolean;
  user: any;
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isAuthenticated,
  user,
  open,
  onClose,
  onLogout,
}) => {
  const location = useLocation();

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        "& .MuiDrawer-paper": {
          width: "250px",
          boxSizing: "border-box",
          paddingTop: 1,
        },
      }}
    >
      <Box sx={{ width: "100%", display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            p: 1,
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, p: 1 }}>
            Menu
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />

        {isAuthenticated ? (
          <List>
            <ListItemButton
              component={Link}
              to="/dashboard"
              onClick={onClose}
              selected={location.pathname === "/dashboard"}
            >
              <ListItemIcon>
                <DashboardIcon
                  color={
                    location.pathname === "/dashboard" ? "primary" : "inherit"
                  }
                />
              </ListItemIcon>
              <ListItemText primary="Dashboard" />
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/courses"
              onClick={onClose}
              selected={location.pathname === "/courses"}
            >
              <ListItemIcon>
                <SchoolIcon
                  color={
                    location.pathname === "/courses" ? "primary" : "inherit"
                  }
                />
              </ListItemIcon>
              <ListItemText primary="Courses" />
            </ListItemButton>

            {user?.role === "admin" && (
              <ListItemButton
                component={Link}
                to="/users"
                onClick={onClose}
                selected={location.pathname === "/users"}
              >
                <ListItemIcon>
                  <PeopleIcon
                    color={
                      location.pathname === "/users" ? "primary" : "inherit"
                    }
                  />
                </ListItemIcon>
                <ListItemText primary="Users" />
              </ListItemButton>
            )}

            <Divider sx={{ my: 1 }} />

            <ListItemButton
              component={Link}
              to="/profile"
              onClick={onClose}
              selected={location.pathname === "/profile"}
            >
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="My Profile" />
            </ListItemButton>

            <ListItemButton
              component={Link}
              to="/settings"
              onClick={onClose}
              selected={location.pathname === "/settings"}
            >
              <ListItemIcon>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>

            <ListItemButton onClick={onLogout}>
              <ListItemIcon>
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText primary="Logout" />
            </ListItemButton>
          </List>
        ) : (
          <List>
            <ListItemButton component={Link} to="/login" onClick={onClose}>
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="Login" />
            </ListItemButton>

            <ListItemButton component={Link} to="/register" onClick={onClose}>
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="Register" />
            </ListItemButton>
          </List>
        )}
      </Box>
    </Drawer>
  );
};

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const open = Boolean(anchorEl);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLogout = () => {
    handleProfileMenuClose();
    setMobileMenuOpen(false);
    dispatch(logout());
    navigate("/login");
  };

  const handleNavigate = (path: string) => {
    handleProfileMenuClose();
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ flexGrow: 1, textDecoration: "none", color: "white" }}
          >
            College Portal
          </Typography>

          {isAuthenticated ? (
            <>
              {/* Desktop Navigation */}
              {!isMobile && (
                <>
                  <Button
                    color="inherit"
                    component={Link}
                    to="/dashboard"
                    startIcon={<DashboardIcon />}
                  >
                    Dashboard
                  </Button>
                  <Button
                    color="inherit"
                    component={Link}
                    to="/courses"
                    startIcon={<SchoolIcon />}
                  >
                    Courses
                  </Button>
                  {user?.role === "admin" && (
                    <Button
                      color="inherit"
                      component={Link}
                      to="/users"
                      startIcon={<PeopleIcon />}
                    >
                      Users
                    </Button>
                  )}
                </>
              )}

              {/* Mobile Menu Toggle */}
              {isMobile && (
                <IconButton
                  edge="start"
                  color="inherit"
                  aria-label="menu"
                  onClick={handleMobileMenuToggle}
                  sx={{ mr: 1 }}
                >
                  <MenuIcon />
                </IconButton>
              )}

              {/* User Profile Button */}
              <Box sx={{ ml: isMobile ? 0 : 1 }}>
                <Tooltip title="Account settings">
                  <IconButton
                    onClick={handleProfileMenuOpen}
                    size="small"
                    sx={{ ml: 2 }}
                    aria-controls={open ? "account-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                  >
                    <Avatar
                      sx={{ width: 32, height: 32, bgcolor: "secondary.main" }}
                    >
                      {user?.username?.charAt(0).toUpperCase() || "U"}
                    </Avatar>
                  </IconButton>
                </Tooltip>
              </Box>

              {/* Profile Menu */}
              <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={open}
                onClose={handleProfileMenuClose}
                onClick={handleProfileMenuClose}
                slotProps={{
                  paper: {
                    elevation: 0,
                    sx: {
                      overflow: "visible",
                      filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                      mt: 1.5,
                      "& .MuiAvatar-root": {
                        width: 32,
                        height: 32,
                        ml: -0.5,
                        mr: 1,
                      },
                      "&:before": {
                        content: '""',
                        display: "block",
                        position: "absolute",
                        top: 0,
                        right: 14,
                        width: 10,
                        height: 10,
                        bgcolor: "background.paper",
                        transform: "translateY(-50%) rotate(45deg)",
                        zIndex: 0,
                      },
                    },
                  },
                }}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              >
                <Box sx={{ px: 2, py: 1 }}>
                  <Typography variant="subtitle1" noWrap>
                    {user?.fullname || user?.username}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {user?.email}
                  </Typography>
                </Box>
                <Divider />
                <MenuItem onClick={() => handleNavigate("/profile")}>
                  <ListItemIcon>
                    <PersonIcon fontSize="small" />
                  </ListItemIcon>
                  My Profile
                </MenuItem>
                <MenuItem onClick={() => handleNavigate("/dashboard")}>
                  <ListItemIcon>
                    <DashboardIcon fontSize="small" />
                  </ListItemIcon>
                  Dashboard
                </MenuItem>
                <MenuItem onClick={() => handleNavigate("/settings")}>
                  <ListItemIcon>
                    <SettingsIcon fontSize="small" />
                  </ListItemIcon>
                  Settings
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleLogout}>
                  <ListItemIcon>
                    <LogoutIcon fontSize="small" />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              {isMobile ? (
                <IconButton
                  edge="start"
                  color="inherit"
                  aria-label="menu"
                  onClick={handleMobileMenuToggle}
                  sx={{ ml: 1 }}
                >
                  <MenuIcon />
                </IconButton>
              ) : (
                <>
                  <Button color="inherit" component={Link} to="/login">
                    Login
                  </Button>
                  <Button color="inherit" component={Link} to="/register">
                    Register
                  </Button>
                </>
              )}
            </>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Navigation Drawer */}
      <MobileDrawer
        isAuthenticated={isAuthenticated}
        user={user}
        open={mobileMenuOpen}
        onClose={handleMobileMenuToggle}
        onLogout={handleLogout}
      />

      <Container component="main" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
        {children}
      </Container>

      <Box
        component="footer"
        sx={{ py: 3, bgcolor: "primary.main", color: "white", mt: "auto" }}
      >
        <Container maxWidth="lg">
          <Typography variant="body2" align="center">
            © {new Date().getFullYear()} College Portal
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default MainLayout;
