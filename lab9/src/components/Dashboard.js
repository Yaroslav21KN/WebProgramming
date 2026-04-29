import React from "react";
import { Grid, Paper, Typography, Stack } from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import ComputerIcon from "@mui/icons-material/Computer";
import StorageIcon from "@mui/icons-material/Storage";

const metrics = [
  { title: "Total Users", value: "1200", icon: <PeopleIcon /> },
  { title: "Active Sessions", value: "320", icon: <ShowChartIcon /> },
  { title: "Devices", value: "89", icon: <ComputerIcon /> },
  { title: "Servers", value: "12", icon: <StorageIcon /> },
];

export default function Dashboard() {
  return (
    <Grid container spacing={2}>
      {metrics.map((item, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Paper elevation={3} sx={{ padding: 2 }}>
            <Stack spacing={1} alignItems="center">
              {item.icon}
              <Typography variant="h6">{item.title}</Typography>
              <Typography variant="h4">{item.value}</Typography>
            </Stack>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}