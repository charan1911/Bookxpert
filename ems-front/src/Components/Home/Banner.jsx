import React from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";

function Banner() {
  const features = [
    {
      icon: <PeopleAltRoundedIcon sx={{ fontSize: 40, color: "#000000" }} />,
      title: "Employees",
      desc: "Manage your workforce efficiently and effortlessly.",
    },
    {
      icon: <InsightsRoundedIcon sx={{ fontSize: 40, color: "#000000" }} />,
      title: "Analytics",
      desc: "Track performance and gain powerful HR insights.",
    },
    {
      icon: <LockRoundedIcon sx={{ fontSize: 40, color: "#000000" }} />,
      title: "Security",
      desc: "Keep employee data safe with top-notch protection.",
    },
  ];

  return (
    <Box
      sx={{
        flex: "1 0 70%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#ffffff",
        color: "#000000",
        px: 2,
        py: 0,
        boxShadow: "inset 0 0 60px rgba(162, 65, 65, 0.05)",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          letterSpacing: "0.5px",
          mb: 1,
          fontSize: { xs: "1.8rem", sm: "2.3rem", md: "2.6rem" },
        }}
      >
        Empower Your Workforce
      </Typography>

      {/* Subtext */}
      <Typography
        variant="body1"
        sx={{
          maxWidth: "550px",
          lineHeight: 1.6,
          opacity: 0.85,
          mb: 5,
          fontSize: { xs: "0.9rem", sm: "1rem" },
        }}
      >
        The Employee Management System that simplifies HR operations — track,
        manage, and empower your team efficiently with a clean, modern interface.
      </Typography>

      {/* Feature Cards */}
      <Grid
        container
        spacing={2}
        justifyContent="center"
        alignItems="stretch"
        sx={{ mb: 5, maxWidth: 900 }}
      >
        {features.map((feature, index) => (
          <Grid item key={index} xs={10} sm={6} md={4}>
            <Card
              sx={{
                height: "100%",
                borderRadius: "16px",
                border: "1px solid #e0e0e0",
                backgroundColor: "#f9f9f9",
                transition: "all 0.3s ease",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                "&:hover": {
                  backgroundColor: "#eeeeee",
                  transform: "translateY(-6px)",
                  boxShadow: "0 6px 15px rgba(0,0,0,0.15)",
                },
              }}
              elevation={0}
            >
              <CardContent
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  py: 3,
                }}
              >
                {feature.icon}
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    mt: 1,
                    mb: 0.5,
                    color: "#000000",
                  }}
                >
                  {feature.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "text.secondary",
                    fontSize: "0.9rem",
                    maxWidth: "220px",
                  }}
                >
                  {feature.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>


    </Box>
  );
}

export default Banner;
