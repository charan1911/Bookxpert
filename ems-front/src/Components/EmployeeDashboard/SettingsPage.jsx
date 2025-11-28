import React from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Avatar,
  IconButton,
} from "@mui/material";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import LockResetOutlinedIcon from "@mui/icons-material/LockResetOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { useNavigate } from "react-router-dom";

function SettingsPage() {
  const navigate = useNavigate();

  const handleClick = (action) => {
    switch (action) {
      case "profile":
        alert("Profile settings clicked");
        break;
      case "forgot":
        alert("Forgot password clicked");
        break;
      case "contact":
        alert("Contact support clicked");
        break;
      case "license":
        alert("License and Policy clicked");
        break;
      case "logout":
        alert("Logged out successfully!");
        navigate("/login");
        break;
      default:
        break;
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #fafafa, #f0f0f0)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      {/* 🔙 Back + Heading */}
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
            "&:hover": { backgroundColor: "#000", color: "#fff" },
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
          Settings
        </Typography>
      </Box>

      {/* ⚙️ Settings Card */}
      <Box
        sx={{
          backgroundColor: "#fff",
          borderRadius: "20px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          width: "100%",
          maxWidth: 600,
          p: 3,
          overflow: "hidden",
        }}
      >
        {/* Profile Section */}
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Avatar
            sx={{
              width: 64,
              height: 64,
              bgcolor: "#000",
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            CG
          </Avatar>
          <Box sx={{ ml: 2 }}>
            <Typography sx={{ fontWeight: 700, color: "#111" }}>
              Charan Gummadi
            </Typography>
            <Typography sx={{ color: "#666", fontSize: "0.9rem" }}>
              charan.gummadi@company.com
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Settings List */}
        <List>
          <ListItem button onClick={() => handleClick("profile")}>
            <ListItemIcon>
              <AccountCircleOutlinedIcon sx={{ color: "#000" }} />
            </ListItemIcon>
            <ListItemText primary="Profile Settings" />
          </ListItem>

          <ListItem button onClick={() => handleClick("forgot")}>
            <ListItemIcon>
              <LockResetOutlinedIcon sx={{ color: "#000" }} />
            </ListItemIcon>
            <ListItemText primary="Forgot Password" />
          </ListItem>

          <ListItem button onClick={() => handleClick("contact")}>
            <ListItemIcon>
              <SupportAgentOutlinedIcon sx={{ color: "#000" }} />
            </ListItemIcon>
            <ListItemText primary="Contact Support" />
          </ListItem>

          <ListItem button onClick={() => handleClick("license")}>
            <ListItemIcon>
              <GavelOutlinedIcon sx={{ color: "#000" }} />
            </ListItemIcon>
            <ListItemText primary="License & Policy" />
          </ListItem>

          <Divider sx={{ my: 2 }} />

          <ListItem
            button
            onClick={() => handleClick("logout")}
            sx={{
              backgroundColor: "#fff5f5",
              borderRadius: "12px",
              "&:hover": { backgroundColor: "#ffe5e5" },
            }}
          >
            <ListItemIcon>
              <LogoutOutlinedIcon sx={{ color: "#d32f2f" }} />
            </ListItemIcon>
            <ListItemText
              primary="Logout"
              primaryTypographyProps={{ color: "#d32f2f", fontWeight: 600 }}
            />
          </ListItem>
        </List>
      </Box>
    </Box>
  );
}

export default SettingsPage;
