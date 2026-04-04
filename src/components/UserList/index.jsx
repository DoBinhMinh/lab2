import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Typography,
} from "@mui/material";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchModel("/user/list")
      .then((data) => {
        setUsers(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div className="user-list-container">
      <Typography variant="body1" className="user-list-note">
        User List
      </Typography>

      <List component="nav">
        {users.map((user, index) => (
          <React.Fragment key={user._id}>
            <ListItem disablePadding>
              <ListItemButton component={Link} to={`/users/${user._id}`}>
                <ListItemText primary={`${user.first_name} ${user.last_name}`} />
              </ListItemButton>
            </ListItem>
            {index !== users.length - 1 && <Divider />}
          </React.Fragment>
        ))}
      </List>
    </div>
  );
}