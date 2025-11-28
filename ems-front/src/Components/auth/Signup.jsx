import React, { useState } from "react";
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
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined"; // 🏠 Home icon

// ✅ Validation Schema
const SignupSchema = Yup.object().shape({
  name: Yup.string().min(3, "Too short!").required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().min(6, "Min 6 characters").required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Confirm your password"),
});

function Signup() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false); // one toggle for both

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
          position: "relative", // so Home button can position inside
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
          Sign Up
        </Typography>

        {/* ✅ Formik Form */}
        <Formik
          initialValues={{
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={SignupSchema}
          onSubmit={(values) => {
            console.log("Signup Data:", values);
            navigate("/login"); // redirect to login after signup
          }}
        >
          {({ errors, touched, handleChange }) => (
            <Form>
              {/* Full Name */}
              <Field
                as={TextField}
                label="Full Name"
                name="name"
                fullWidth
                variant="outlined"
                onChange={handleChange}
                error={touched.name && Boolean(errors.name)}
                helperText={touched.name && errors.name}
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineOutlinedIcon sx={{ color: "#000000" }} />
                    </InputAdornment>
                  ),
                }}
              />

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
                type={showPassword ? "text" : "password"}
                fullWidth
                variant="outlined"
                onChange={handleChange}
                error={touched.password && Boolean(errors.password)}
                helperText={touched.password && errors.password}
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon sx={{ color: "#000000" }} />
                    </InputAdornment>
                  ),
                }}
              />

              {/* Confirm Password */}
              <Field
                as={TextField}
                label="Confirm Password"
                name="confirmPassword"
                type={showPassword ? "text" : "password"}
                fullWidth
                variant="outlined"
                onChange={handleChange}
                error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                helperText={touched.confirmPassword && errors.confirmPassword}
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon sx={{ color: "#000000" }} />
                    </InputAdornment>
                  ),
                }}
              />

              {/* 👁️ One Toggle for Both Password Fields */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  mb: 3,
                }}
              >
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                  size="small"
                >
                  {showPassword ? (
                    <VisibilityOffOutlinedIcon sx={{ color: "#000000" }} />
                  ) : (
                    <VisibilityOutlinedIcon sx={{ color: "#000000" }} />
                  )}
                </IconButton>
                <Typography sx={{ fontSize: "0.85rem", color: "#000000", ml: 1 }}>
                  {showPassword ? "Hide Password" : "Show Password"}
                </Typography>
              </Box>

              {/* Sign Up Button */}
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
                Sign Up
              </Button>
            </Form>
          )}
        </Formik>

        {/* Redirect to Login */}
        <Typography sx={{ mt: 2, fontSize: "0.9rem", color: "#333" }}>
          Already have an account?{" "}
          <Link
            onClick={() => navigate("/login")}
            underline="hover"
            sx={{
              color: "#000000",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Login
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Signup;
