import React from "react";
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid,
  IconButton,
} from "@mui/material";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import { useNavigate } from "react-router-dom";

const employees = [
  { id: 1, name: "Charan Gummadi", role: "Full Stack Developer", exp: 2, img: "" },
  { id: 2, name: "Harika Rao", role: "UI/UX Designer", exp: 1.5, img: "" },
  { id: 3, name: "Ravi Teja", role: "AI Engineer", exp: 4, img: "" },
  { id: 4, name: "Sneha Reddy", role: "Project Manager", exp: 3, img: "" },
  { id: 5, name: "Manoj Kumar", role: "Backend Developer", exp: 3.5, img: "" },
  { id: 6, name: "Aarav Sharma", role: "QA Tester", exp: 2, img: "" },
];

function EmployeesList() {
  const navigate = useNavigate();

  const handleModify = (id) => console.log("Modify employee:", id);
  const handleDelete = (id) => console.log("Delete employee:", id);

  return (
    <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, backgroundColor: "#fafafa" }}>
      {/* 🔙 Back Button */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <IconButton
          onClick={() => navigate(-1)}
          sx={{
            color: "#000",
            backgroundColor: "#fff",
            borderRadius: "50%",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            "&:hover": {
              backgroundColor: "#000",
              color: "#fff",
            },
          }}
        >
          <ArrowBackIosNewOutlinedIcon sx={{ fontSize: 20 }} />
        </IconButton>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
            color: "#222",
            ml: 2,
          }}
        >
          Employees List
        </Typography>
      </Box>

      {/* 🧑 Employee Cards */}
      <Grid container spacing={2} justifyContent="center" alignItems="stretch">
        {employees.map((emp) => (
          <Grid item key={emp.id} xs={6} sm={4} md={2}>
            <Card
              sx={{
                height: "100%",
                borderRadius: "12px",
                boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
                },
                textAlign: "center",
                backgroundColor: "#fff",
              }}
            >
              {emp.img ? (
                <CardMedia
                  component="img"
                  height="140"
                  image={emp.img}
                  alt={emp.name}
                  sx={{
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <Box
                  sx={{
                    height: 140,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#f5f5f5",
                    borderTopLeftRadius: "12px",
                    borderTopRightRadius: "12px",
                  }}
                >
                  <PersonOutlineOutlinedIcon sx={{ fontSize: 60, color: "#9e9e9e" }} />
                </Box>
              )}

              <CardContent>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#111" }}>
                  {emp.name}
                </Typography>
                <Typography variant="body2" sx={{ color: "#555", mb: 1 }}>
                  {emp.role}
                </Typography>
                <Typography variant="body2" sx={{ color: "#777", mb: 2 }}>
                  Exp: {emp.exp} yrs
                </Typography>

                <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    sx={{
                      textTransform: "none",
                      borderColor: "#000",
                      color: "#000",
                      "&:hover": {
                        backgroundColor: "#000",
                        color: "#fff",
                      },
                    }}
                    onClick={() => handleModify(emp.id)}
                  >
                    Modify
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    sx={{
                      textTransform: "none",
                      backgroundColor: "#aa0303ff",
                      "&:hover": {
                        backgroundColor: "#b71c1c",
                      },
                    }}
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default EmployeesList;
