import React, { useState } from "react";
import {
  Box,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Button,
  TextField,
  InputAdornment,
} from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";

function EmployeeFilter({ onApply, onSearch, onClear }) {
  const [filters, setFilters] = useState({
    search: "",
    name: "",
    age: "",
    exp: "",
    attendance: "",
    achievements: "",
  });

  const handleChange = (field) => (event) => {
    const updated = { ...filters, [field]: event.target.value };
    setFilters(updated);
    if (field === "search" && onSearch) {
      onSearch(event.target.value); // live search
    }
  };

  const handleApply = () => {
    onApply(filters);
  };

  const handleClear = () => {
    setFilters({
      search: "",
      name: "",
      age: "",
      exp: "",
      attendance: "",
      achievements: "",
    });
    if (onClear) onClear(); // tell parent to reset
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
        mb: 3,
        px: 2,
        py: 1,
      }}
    >
      {/* 🔍 Search Bar */}
      <TextField
        placeholder="Search employee..."
        size="small"
        value={filters.search}
        onChange={handleChange("search")}
        sx={{
          minWidth: 200,
          backgroundColor: "#fff",
          borderRadius: "6px",
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchOutlinedIcon sx={{ color: "#000000" }} />
            </InputAdornment>
          ),
        }}
      />

      {/* Name Filter */}
      <FormControl sx={{ minWidth: 120 }} size="small">
        <InputLabel>Name</InputLabel>
        <Select
          value={filters.name}
          onChange={handleChange("name")}
          label="Name"
        >
          <MenuItem value="">None</MenuItem>
          <MenuItem value="A-Z">A → Z</MenuItem>
          <MenuItem value="Z-A">Z → A</MenuItem>
        </Select>
      </FormControl>

      {/* Age Filter */}
      <FormControl sx={{ minWidth: 120 }} size="small">
        <InputLabel>Age</InputLabel>
        <Select value={filters.age} onChange={handleChange("age")} label="Age">
          <MenuItem value="">None</MenuItem>
          <MenuItem value="Ascending">Ascending</MenuItem>
          <MenuItem value="Descending">Descending</MenuItem>
        </Select>
      </FormControl>

      {/* Experience Filter */}
      <FormControl sx={{ minWidth: 140 }} size="small">
        <InputLabel>Experience</InputLabel>
        <Select
          value={filters.exp}
          onChange={handleChange("exp")}
          label="Experience"
        >
          <MenuItem value="">None</MenuItem>
          <MenuItem value="Ascending">Ascending</MenuItem>
          <MenuItem value="Descending">Descending</MenuItem>
        </Select>
      </FormControl>

      {/* Attendance Filter */}
      <FormControl sx={{ minWidth: 140 }} size="small">
        <InputLabel>Attendance</InputLabel>
        <Select
          value={filters.attendance}
          onChange={handleChange("attendance")}
          label="Attendance"
        >
          <MenuItem value="">None</MenuItem>
          <MenuItem value="Ascending">Ascending</MenuItem>
          <MenuItem value="Descending">Descending</MenuItem>
        </Select>
      </FormControl>

      {/* Achievements Filter */}
      <FormControl sx={{ minWidth: 160 }} size="small">
        <InputLabel>Achievements</InputLabel>
        <Select
          value={filters.achievements}
          onChange={handleChange("achievements")}
          label="Achievements"
        >
          <MenuItem value="">None</MenuItem>
          <MenuItem value="Ascending">Ascending</MenuItem>
          <MenuItem value="Descending">Descending</MenuItem>
        </Select>
      </FormControl>

      {/* Apply + Clear Buttons */}
      <Button
        variant="contained"
        onClick={handleApply}
        sx={{
          backgroundColor: "#000",
          color: "#fff",
          px: 3,
          borderRadius: "6px",
          fontWeight: 600,
          "&:hover": {
            backgroundColor: "#fff",
            color: "#000",
            border: "1px solid #000",
          },
        }}
      >
        Apply
      </Button>

      <Button
        variant="outlined"
        onClick={handleClear}
        sx={{
          color: "#000",
          borderColor: "#000",
          px: 3,
          borderRadius: "6px",
          fontWeight: 600,
          "&:hover": {
            backgroundColor: "#000",
            color: "#fff",
          },
        }}
      >
        Clear
      </Button>
    </Box>
  );
}

export default EmployeeFilter;
