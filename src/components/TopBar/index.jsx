import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

export default function TopBar() {
  const location = useLocation();
  const [contextText, setContextText] = useState("Photo Sharing App");

  useEffect(() => {
    if (location.pathname === "/users") {
      setContextText("Users");
      return;
    }

    if (location.pathname.startsWith("/users/")) {
      const userId = location.pathname.split("/")[2];
      fetchModel(`/user/${userId}`)
        .then((user) => {
          setContextText(`${user.first_name} ${user.last_name}`);
        })
        .catch(() => {
          setContextText("User Detail");
        });
      return;
    }

    if (location.pathname.startsWith("/photos/")) {
      const userId = location.pathname.split("/")[2];
      fetchModel(`/user/${userId}`)
        .then((user) => {
          setContextText(`Photos of ${user.first_name} ${user.last_name}`);
        })
        .catch(() => {
          setContextText("User Photos");
        });
      return;
    }

    setContextText("Photo Sharing App");
  }, [location]);

  return (
    <AppBar className="topbar-appBar" position="fixed">
      <Toolbar className="topbar-toolbar">
        <Typography
          variant="h5"
          color="inherit"
          component={Link}
          to="/users"
          sx={{ textDecoration: "none", color: "inherit" }}
        >
          Đỗ Minh
        </Typography>

        <Typography variant="h6" color="inherit">
          {contextText}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}