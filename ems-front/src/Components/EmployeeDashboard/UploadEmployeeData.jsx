import React, { useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Button,
  Grid,
  FormControlLabel,
  Checkbox,
  Avatar,
  IconButton,
} from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import { useNavigate } from "react-router-dom";

function UploadEmployeeData() {
  const navigate = useNavigate();
  const [employee, setEmployee] = useState({
    name: "",
    age: "",
    exp: "",
    project: "",
    attendance: "",
    remarks: "",
    achievements: "",
    noticePeriod: false,
    image: null,
  });

  const [preview, setPreview] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handleCheckboxChange = (e) => {
    setEmployee({ ...employee, noticePeriod: e.target.checked });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEmployee({ ...employee, image: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = () => {
    console.log("Uploaded Employee Data:", employee);
    alert("Employee uploaded successfully!");
    navigate(-1);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f8f8, #f1f1f1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      {/* 🔙 Back Icon + Heading */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          width: "100%",
          maxWidth: 600,
          mb: 3,
        }}
      >
        <IconButton
          onClick={() => navigate(-1)}
          sx={{
            backgroundColor: "#fff",
            border: "1px solid #ddd",
            boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            "&:hover": {
              backgroundColor: "#000",
              color: "#fff",
            },
          }}
        >
          <ArrowBackIosNewOutlinedIcon fontSize="small" />
        </IconButton>
        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            textAlign: "center",
            fontWeight: 700,
            color: "#222",
            letterSpacing: "0.5px",
            mr: 5,
          }}
        >
          Upload Employee
        </Typography>
      </Box>

      {/* 🧾 Upload Form */}
      <Box
        sx={{
          backgroundColor: "#ffffff",
          p: { xs: 3, sm: 4 },
          borderRadius: "20px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
          width: "100%",
          maxWidth: 600,
          transition: "0.3s ease",
          "&:hover": {
            boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
          },
        }}
      >
        <Grid container spacing={2}>
          {/* 🧍 Image Upload */}
          <Grid item xs={12} sx={{ textAlign: "center" }}>
            <Avatar
              src={preview}
              sx={{
                width: 100,
                height: 100,
                margin: "0 auto 12px auto",
                border: "2px solid #e0e0e0",
              }}
            />
            <Button
              variant="outlined"
              component="label"
              startIcon={<CloudUploadOutlinedIcon />}
              sx={{
                textTransform: "none",
                borderColor: "#000",
                color: "#000",
                borderRadius: "8px",
                px: 2,
                "&:hover": { backgroundColor: "#000", color: "#fff" },
              }}
            >
              Upload Image
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={handleImageUpload}
              />
            </Button>
          </Grid>

          {/* Name */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Name"
              name="name"
              value={employee.name}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>

          {/* Age */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="number"
              label="Age"
              name="age"
              value={employee.age}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>

          {/* Experience */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="number"
              label="Experience (Years)"
              name="exp"
              value={employee.exp}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>

          {/* Project */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Project Name"
              name="project"
              value={employee.project}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>

          {/* Attendance */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="number"
              label="Attendance (%)"
              name="attendance"
              value={employee.attendance}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>

          {/* Remarks */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Remarks"
              name="remarks"
              value={employee.remarks}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>

          {/* Achievements */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="number"
              label="Achievements"
              name="achievements"
              value={employee.achievements}
              onChange={handleChange}
              variant="outlined"
            />
          </Grid>

          {/* Notice Period */}
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={employee.noticePeriod}
                  onChange={handleCheckboxChange}
                />
              }
              label="In Notice Period"
              sx={{ color: "#444" }}
            />
          </Grid>

          {/* Upload Button */}
          <Grid item xs={12}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleUpload}
              sx={{
                mt: 1,
                py: 1.3,
                backgroundColor: "#000",
                color: "#fff",
                fontWeight: 600,
                textTransform: "none",
                borderRadius: "10px",
                letterSpacing: "0.3px",
                "&:hover": {
                  backgroundColor: "#fff",
                  color: "#000",
                  border: "1px solid #000",
                },
              }}
            >
              Upload Employee
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default UploadEmployeeData;
