import React from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import UserList from "./components/UserList";
import UserDetail from "./components/UserDetail";
import UserPhotos from "./components/UserPhotos";

import "./App.css";

function AppLayout() {
  return (
    <>
      <TopBar />

      <Grid container className="main-grid">
        <Grid item xs={2}>
          <Paper className="sidebar-paper" elevation={3}>
            <UserList />
          </Paper>
        </Grid>

        <Grid item xs={9}>
          <Paper className="content-paper" elevation={3}>
            <Routes>
              <Route path="/" element={<Navigate to="/users" replace />} />
              <Route
                path="/users"
                element={<div className="welcome-text">Chọn một người dùng ở danh sách bên trái.</div>}
              />
              <Route path="/users/:userId" element={<UserDetail />} />
              <Route path="/photos/:userId" element={<UserPhotos />} />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}