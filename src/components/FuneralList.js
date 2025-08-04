import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Dialog,
  DialogActions,
  DialogTitle,
} from "@mui/material";

export default function FuneralList() {
  const [funerals, setFunerals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchFunerals();
  }, []);

  const fetchFunerals = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3001/api/funerals");
      setFunerals(res.data);
    } catch (error) {
      alert("Error fetching funerals");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:3001/api/funerals/${deleteId}`);
      setDeleteId(null);
      fetchFunerals();
    } catch (error) {
      alert("Error deleting funeral");
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 6, px: 4 }}>
      <Box
        sx={{
          backgroundColor: "gray",
          p: 2,
          borderRadius: 4,
          boxShadow: 4,
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1">
            ບັນທຶກຂໍ້ມູນຜູ້ຈອງ
          </Typography>
          <Button variant="contained" color="primary" onClick={() => navigate("/add")}>
            Add New
          </Button>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={6}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer component={Paper} elevation={0}>
            <Table>
              <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold", color: "#000" }}>ID</TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Full Name</TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Nickname</TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Birth Date</TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Death Date</TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Preferred Temple</TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "#000" }}>Phone</TableCell>
                  <TableCell sx={{ fontWeight: "bold", color: "#000" }} align="center">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {funerals.map((funeral) => (
                  <TableRow key={funeral.id}>
                    <TableCell>{funeral.id}</TableCell>
                    <TableCell>{funeral.full_name}</TableCell>
                    <TableCell>{funeral.nickname}</TableCell>
                    <TableCell>{funeral.birth_date}</TableCell>
                    <TableCell>{funeral.death_date}</TableCell>
                    <TableCell>{funeral.preferred_temple}</TableCell>
                    <TableCell>{funeral.contact_phone}</TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="contained"
                        sx={{
                          backgroundColor: "#28a745",
                          color: "#fff",
                          mr: 1,
                          "&:hover": { backgroundColor: "#218838" },
                        }}
                        onClick={() => navigate(`/edit/${funeral.id}`)}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        sx={{
                          backgroundColor: "#dc3545",
                          color: "#fff",
                          "&:hover": { backgroundColor: "#c82333" },
                        }}
                        onClick={() => setDeleteId(funeral.id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {funerals.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      No records found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Dialog open={deleteId !== null} onClose={() => setDeleteId(null)}>
          <DialogTitle>Confirm delete this record?</DialogTitle>
          <DialogActions>
            <Button onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button color="error" onClick={handleDelete}>
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Container>
  );
}
