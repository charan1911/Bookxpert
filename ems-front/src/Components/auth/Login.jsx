import React from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Link,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined"; // 🏠 Home icon

// ✅ Validation schema
const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Min 6 characters")
    .required("Password is required"),
});

function Login() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        width: "95vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff",
        margin: "0 auto",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          width: "90%",
          maxWidth: 360,
          p: 4,
          borderRadius: 3,
          textAlign: "center",
          position: "relative", // For home icon placement
        }}
      >
        {/* 🏠 Home Icon Button */}
        <IconButton
          onClick={() => navigate("/")}
          sx={{
            position: "absolute",
            top: 8,
            left: 8,
            color: "#000000",
            transition: "0.3s",
            "&:hover": { transform: "scale(1.1)" },
          }}
        >
          <HomeOutlinedIcon />
        </IconButton>

        <Typography
          variant="h5"
          sx={{ mb: 3, fontWeight: 600, color: "#000000" }}
        >
          Login
        </Typography>

        {/* ✅ Formik Form */}
        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={(values) => {
            console.log("Login Data:", values);
            navigate("/dashboard"); // redirect after login (optional)
          }}
        >
          {({ errors, touched, handleChange }) => (
            <Form>
              {/* Email */}
              <Field
                as={TextField}
                label="Email"
                name="email"
                type="email"
                fullWidth
                variant="outlined"
                onChange={handleChange}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon sx={{ color: "#000000" }} />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Password */}
              <Field
                as={TextField}
                label="Password"
                name="password"
                type="password"
                fullWidth
                variant="outlined"
                onChange={handleChange}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
                sx={{ mb: 3 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon sx={{ color: "#000000" }} />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Login Button */}
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: "#000000",
                  color: "#ffffff",
                  borderRadius: "6px",
                  fontWeight: 600,
                  "&:hover": {
                    backgroundColor: "#ffffff",
                    color: "#000000",
                    border: "1px solid #000000",
                  },
                }}
              >
                Login
              </Button>
            </Form>
          )}
        </Formik>

        {/* ✅ Redirect to Signup */}
        <Typography sx={{ mt: 2, fontSize: "0.9rem", color: "#333" }}>
          Don’t have an account?{" "}
          <Link
            onClick={() => navigate("/signup")}
            underline="hover"
            sx={{
              color: "#000000",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Sign up
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;
