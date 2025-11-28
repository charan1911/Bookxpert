import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import InsertChartOutlinedIcon from "@mui/icons-material/InsertChartOutlined";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import EmployeeFilter from "./EmployeeFilter";
import EmployeeTable from "./EmployeeTable";
import EmployeeNavbar from "./EmployeeNavbar";

const initialEmployees = [
  { name: "Charaan Gummadi", age: 24, exp: 2, project: "Smart Service App", attendance: 96, remarks: "Excellent", achievements: 12, noticePeriod: false },
  { name: "Harika Rao", age: 23, exp: 1.5, project: "HR Portal", attendance: 92, remarks: "Very Good", achievements: 9, noticePeriod: false },
  { name: "Ravi Teja", age: 27, exp: 4, project: "AI Chatbot", attendance: 89, remarks: "Good", achievements: 15, noticePeriod: true },
  { name: "Sneha Reddy", age: 25, exp: 3, project: "Inventory Tracker", attendance: 94, remarks: "Outstanding", achievements: 18, noticePeriod: false },
  { name: "Manoj Kumar", age: 26, exp: 3.5, project: "E-Commerce Platform", attendance: 85, remarks: "Satisfactory", achievements: 7, noticePeriod: true },
];

function EmployeeDashboard() {
  const [filteredEmployees, setFilteredEmployees] = useState(initialEmployees);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // 🔍 Apply Filter Logic
  const handleFilterApply = (filters) => {
    let filtered = [...initialEmployees];

    if (filters.search && filters.search.trim() !== "") {
      filtered = filtered.filter((emp) =>
        emp.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.name === "A-Z") filtered.sort((a, b) => a.name.localeCompare(b.name));
    else if (filters.name === "Z-A") filtered.sort((a, b) => b.name.localeCompare(a.name));

    if (filters.age === "Ascending") filtered.sort((a, b) => a.age - b.age);
    else if (filters.age === "Descending") filtered.sort((a, b) => b.age - a.age);

    if (filters.exp === "Ascending") filtered.sort((a, b) => a.exp - b.exp);
    else if (filters.exp === "Descending") filtered.sort((a, b) => b.exp - a.exp);

    if (filters.attendance === "Ascending") filtered.sort((a, b) => a.attendance - b.attendance);
    else if (filters.attendance === "Descending") filtered.sort((a, b) => b.attendance - a.attendance);

    if (filters.achievements === "Ascending") filtered.sort((a, b) => a.achievements - b.achievements);
    else if (filters.achievements === "Descending") filtered.sort((a, b) => b.achievements - a.achievements);

    setFilteredEmployees(filtered);
  };

  // ✨ Live Search
  const handleSearch = (searchTerm) => {
    const filtered = initialEmployees.filter((emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEmployees(filtered);
  };

  // 🧹 Clear Filters
  const handleClear = () => setFilteredEmployees(initialEmployees);

  return (
    <Box
      sx={{
        backgroundColor: "#ffffff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 🔝 Navbar */}
      <EmployeeNavbar />

      {/* 📊 Main Section */}
      <Box
        sx={{
          flex: 1,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          py: 3,
          overflow: "auto",
        }}
      >
        <EmployeeFilter
          onApply={handleFilterApply}
          onSearch={handleSearch}
          onClear={handleClear}
        />
        <EmployeeTable employees={filteredEmployees} />
      </Box>

      {/* 📉 Bottom Analytics Bar */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          py: 2,
          backgroundColor: "#f9f9f9",
          borderTop: "1px solid #e0e0e0",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 3,
            py: 2,
            gap: 2,
            backgroundColor: "#ffffff",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderRadius: "10px",
            width: "90%",
            maxWidth: "1000px",
          }}
        >
          {/* Left - Visual Analytics */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <InsertChartOutlinedIcon sx={{ color: "#000000", fontSize: 26 }} />
            {!isMobile && (
              <Typography sx={{ fontWeight: 600, color: "#000000" }}>
                Visual Analytics
              </Typography>
            )}
          </Box>

          {/* Right - Download */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {!isMobile && (
              <Typography sx={{ fontWeight: 600, color: "#000000" }}>
                Download Report
              </Typography>
            )}
            <IconButton sx={{ color: "#000000" }}>
              <DownloadOutlinedIcon />
            </IconButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default EmployeeDashboard;
