import React from "react";
import Navigation from "./components/Navigation";
import Dashboard from "./components/Dashboard";
import AssetForm from "./components/AssetForm";
import { Container, Stack } from "@mui/material";

function App() {
  return (
    <>
      <Navigation />

      <Container sx={{ mt: 3 }}>
        <Stack spacing={4}>
          <Dashboard />
          <AssetForm />
        </Stack>
      </Container>
    </>
  );
}

export default App;