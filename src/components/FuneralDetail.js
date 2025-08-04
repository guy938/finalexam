import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Paper,
  Box,
  Divider,
  Button,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

export default function FuneralDetail() {
  const [funeral, setFuneral] = useState(null);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3001/api/funerals/${id}`)
      .then((res) => setFuneral(res.data))
      .catch(() => alert("Failed to load funeral record"));
  }, [id]);

  if (!funeral) {
    return (
      <Container maxWidth="sm" sx={{ mt: 5 }}>
        <Typography variant="h6">Loading funeral record...</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          Funeral Detail
        </Typography>
        <Divider sx={{ mb: 2 }} />

        <Box mb={2}>
          <Typography variant="subtitle2">Full Name</Typography>
          <Typography>{funeral.full_name}</Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle2">Nickname</Typography>
          <Typography>{funeral.nickname || "-"}</Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle2">Birth Date</Typography>
          <Typography>{funeral.birth_date}</Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle2">Death Date</Typography>
          <Typography>{funeral.death_date}</Typography>
        </Box>

        <Box mb={2}>
          <Typography variant="subtitle2">Preferred Temple</Typography>
          <Typography>{funeral.preferred_temple || "-"}</Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box display="flex" justifyContent="flex-end">
          <Button variant="contained" onClick={() => navigate("/")}>
            Back to List
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
