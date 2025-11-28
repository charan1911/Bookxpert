import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PostAddOutlinedIcon from "@mui/icons-material/PostAddOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ListAltOutlinedIcon from "@mui/icons-material/ListAltOutlined";
import { useNavigate } from "react-router-dom";

function EmployeeNavbar() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        backgroundColor: "#ffffff",
        color: "#000000",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: { xs: 2, sm: 4 },
          minHeight: "64px",
        }}
      >
        {/* 🔹 Left Section - Home */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            cursor: "pointer",
          }}
          onClick={() => navigate("/")}
        >
          <HomeOutlinedIcon sx={{ fontSize: 26, color: "#000000" }} />
          {!isMobile && (
            <Typography
              sx={{
                fontWeight: 600,
                fontSize: "1.1rem",
                letterSpacing: "0.5px",
              }}
            >
              Home
            </Typography>
          )}
        </Box>

        {/* 🔹 Right Section - List | Post | Settings */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <IconButton
            sx={{ color: "#000000" }}
            onClick={() => navigate("/EmployeesList")}
          >
            <ListAltOutlinedIcon sx={{ fontSize: 24 }} />
          </IconButton>

          <IconButton
            sx={{ color: "#000000" }}
            onClick={() => navigate("/UploadEmployeeData")}
          >
            <PostAddOutlinedIcon sx={{ fontSize: 24 }} />
          </IconButton>

          <IconButton
            sx={{ color: "#000000" }}
            onClick={() => navigate("/SettingsPage")}
          >
            <SettingsOutlinedIcon sx={{ fontSize: 24 }} />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default EmployeeNavbar;
