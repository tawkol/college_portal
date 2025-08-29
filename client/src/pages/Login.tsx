import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Box, Typography, Paper, Container } from "@mui/material";
import { useAppDispatch } from "../hooks/useRedux";
import FormControl from "../components/common/FormControl";
import { login } from "../store/authSlice";
import { loginSchema } from "../utils/validationSchemas";
import type { LoginCredentials } from "../types/auth";

const Login = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (data: LoginCredentials) => {
    setLoading(true);
    setError(null);
    try {
      await dispatch(login(data)).unwrap();
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Paper
        elevation={3}
        sx={{
          p: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mt: 8,
        }}
      >
        <Typography component="h1" variant="h4" sx={{ mb: 3 }}>
          College Portal
        </Typography>

        <FormControl
          title="Sign In"
          schema={loginSchema}
          defaultValues={{ email: "", password: "" }}
          onSubmit={handleLogin}
          fields={[
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true,
            },
            {
              name: "password",
              label: "Password",
              type: "password",
              required: true,
            },
          ]}
          submitText="Sign In"
          isLoading={loading}
          error={error}
        />

        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Typography variant="body2">
            Don't have an account?{" "}
            <Link to="/register" style={{ textDecoration: "none" }}>
              Sign up
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;
