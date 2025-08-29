import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Box, Typography, Paper, Container } from "@mui/material";
import { useAppDispatch } from "../hooks/useRedux";
import FormControl from "../components/common/FormControl";
import { register } from "../store/authSlice";
import { registerSchema } from "../utils/validationSchemas";
import type { RegisterFormSchema } from "../types/forms";

const Register = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (formData: RegisterFormSchema) => {
    setLoading(true);
    setError(null);
    try {
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...registerData } = formData;
      await dispatch(register(registerData)).unwrap();
      navigate("/login");
    } catch (err: any) {
      setError(err.message || "Failed to register. Please try again.");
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
          title="Create Account"
          schema={registerSchema}
          defaultValues={{
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
            fullname: "",
          }}
          onSubmit={handleRegister}
          fields={[
            { name: "fullname", label: "Full Name", required: true },
            { name: "username", label: "Username", required: true },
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
            {
              name: "confirmPassword",
              label: "Confirm Password",
              type: "password",
              required: true,
            },
          ]}
          submitText="Sign Up"
          isLoading={loading}
          error={error}
        />

        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Typography variant="body2">
            Already have an account?{" "}
            <Link to="/login" style={{ textDecoration: "none" }}>
              Sign in
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Register;
