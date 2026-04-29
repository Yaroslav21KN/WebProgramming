import React from "react";
import {
  Paper,
  TextField,
  Select,
  MenuItem,
  Slider,
  Typography,
  Stack,
  InputAdornment
} from "@mui/material";

export default function AssetForm() {
  return (
    <Paper elevation={4} sx={{ padding: 3, maxWidth: 400 }}>
      <Stack spacing={2}>
        <Typography variant="h6">Asset Registration</Typography>

        <TextField label="Asset Name" variant="outlined" fullWidth />
        <TextField label="Description" variant="filled" fullWidth />

        <Select defaultValue="" displayEmpty>
          <MenuItem value="">Select Category</MenuItem>
          <MenuItem value="IT">IT</MenuItem>
          <MenuItem value="Finance">Finance</MenuItem>
        </Select>

        <TextField
          label="Price"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">$</InputAdornment>
            ),
          }}
        />

        <Typography>Priority Level</Typography>
        <Slider min={1} max={10} step={1} marks valueLabelDisplay="auto" />
      </Stack>
    </Paper>
  );
}