import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Divider,
} from "@mui/material";
import fetchModel from "../../lib/fetchModelData";
import "./styles.css";

function formatDateTime(dateString) {
  return new Date(dateString).toLocaleString();
}

export default function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState(null);

  useEffect(() => {
    fetchModel(`/photosOfUser/${userId}`)
      .then((data) => {
        setPhotos(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [userId]);

  if (photos === null) {
    return <Typography variant="h6">Loading...</Typography>;
  }

  if (photos.length === 0) {
    return <Typography variant="body1">No photos found</Typography>;
  }

  return (
    <div className="user-photos-container">
      {photos.map((photo) => (
        <Card key={photo._id} className="photo-card">
          <CardMedia
            component="img"
            image={`/images/${photo.file_name}`}
            alt={photo.file_name}
            className="photo-img"
          />

          <CardContent>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Posted: {formatDateTime(photo.date_time)}
            </Typography>

            <Divider className="photo-divider" />

            <Typography variant="h6" gutterBottom>
              Comments
            </Typography>

            {photo.comments && photo.comments.length > 0 ? (
              photo.comments.map((comment) => (
                <div key={comment._id} className="comment-item">
                  <Typography variant="body2" color="text.secondary">
                    {formatDateTime(comment.date_time)}
                  </Typography>

                  <Typography variant="body1">
                    <Link
                      to={`/users/${comment.user._id}`}
                      className="comment-user"
                    >
                      {comment.user.first_name} {comment.user.last_name}
                    </Link>
                    : {comment.comment}
                  </Typography>
                </div>
              ))
            ) : (
              <Typography variant="body2">No comments</Typography>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}