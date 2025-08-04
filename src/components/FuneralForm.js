import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";

export default function FuneralForm() {
  const [formData, setFormData] = useState({
    full_name: "",
    nickname: "",
    birth_date: "",
    death_date: "",
    preferred_temple: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  useEffect(() => {
    if (isEdit) {
      axios
        .get(`http://localhost:3001/api/funerals/${id}`)
        .then((res) => setFormData(res.data))
        .catch(() => alert("Failed to load data"));
    }
  }, [id]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const request = isEdit
      ? axios.put(`http://localhost:3001/api/funerals/${id}`, formData)
      : axios.post("http://localhost:3001/api/funerals", formData);

    request
      .then(() => navigate("/"))
      .catch(() => alert("Failed to save data"));
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" gutterBottom>
          {isEdit ? "Edit Funeral Record" : "Add New Funeral"}
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Full Name"
            name="full_name"
            value={formData.full_name}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
          />
          <TextField
            label="Nickname"
            name="nickname"
            value={formData.nickname}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Birth Date"
            name="birth_date"
            type="date"
            value={formData.birth_date}
            onChange={handleChange}
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Death Date"
            name="death_date"
            type="date"
            value={formData.death_date}
            onChange={handleChange}
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />
          <TextField
            label="Preferred Temple"
            name="preferred_temple"
            value={formData.preferred_temple}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <TextField
            label="phone"
            name="contact_phone"
            value={formData.contact_phone}
            onChange={handleChange}
            fullWidth
            margin="normal"
          />
          <Box mt={3} display="flex" justifyContent="space-between">
            <Button variant="outlined" onClick={() => navigate("/")}>
              Cancel
            </Button>
            <Button type="submit" variant="contained">
              {isEdit ? "Update" : "Create"}
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}
