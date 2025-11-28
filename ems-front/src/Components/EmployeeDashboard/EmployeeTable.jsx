import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
} from "@mui/material";

function EmployeeTable({ employees }) {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        px: 2,
        width: "90%",
      }}
    >
      <TableContainer
        component={Paper}
        sx={{
          maxWidth: "95vw", // full width with side padding
          maxHeight: "70vh", // scroll vertically if too long
          borderRadius: 3,
          overflowX: "auto", // scroll horizontally
          overflowY: "auto", // scroll vertically
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <Table stickyHeader aria-label="employee table">
          <TableHead>
            <TableRow>
              {[
                "Name",
                "Age",
                "Experience (yrs)",
                "Project Name",
                "Attendance (%)",
                "Remarks",
                "Achievements",
                "Notice Period",
              ].map((header, index) => (
                <TableCell
                  key={index}
                  sx={{
                    backgroundColor: "#000000",
                    color: "#ffffff",
                    fontWeight: "600",
                    fontSize: "0.95rem",
                    textAlign: "center",
                    whiteSpace: "nowrap", // prevent header wrapping
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {employees.map((emp, index) => (
              <TableRow
                key={index}
                sx={{
                  "&:hover": {
                    backgroundColor: "rgba(0,0,0,0.03)",
                    transition: "0.3s",
                  },
                }}
              >
                <TableCell align="center">{emp.name}</TableCell>
                <TableCell align="center">{emp.age}</TableCell>
                <TableCell align="center">{emp.exp}</TableCell>
                <TableCell align="center">{emp.project}</TableCell>
                <TableCell align="center">{emp.attendance}</TableCell>
                <TableCell align="center">{emp.remarks}</TableCell>
                <TableCell align="center">{emp.achievements}</TableCell>
                <TableCell align="center">
                  {emp.noticePeriod ? "Yes" : "No"}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}

export default EmployeeTable;
