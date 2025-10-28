import React, { useState } from "react";
import axios from "axios";
import { TextField, Button, Box } from "@mui/material";

function AddBookForm({ onBookAdded }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
    stock: "",
    publishedYear: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/books", form);
    setForm({
      title: "",
      author: "",
      genre: "",
      price: "",
      stock: "",
      publishedYear: "",
    });
    onBookAdded();
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <TextField label="Title" name="title" value={form.title} onChange={handleChange} required fullWidth sx={{ mb: 2 }} />
      <TextField label="Author" name="author" value={form.author} onChange={handleChange} required fullWidth sx={{ mb: 2 }} />
      <TextField label="Genre" name="genre" value={form.genre} onChange={handleChange} required fullWidth sx={{ mb: 2 }} />
      <TextField label="Price" name="price" value={form.price} onChange={handleChange} required fullWidth sx={{ mb: 2 }} />
      <Button variant="contained" color="primary" type="submit">Add Book</Button>
    </Box>
  );
}

export default AddBookForm;
