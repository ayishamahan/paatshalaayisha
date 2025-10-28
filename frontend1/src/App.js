import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Typography, Button, Box } from "@mui/material";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";

function App() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/api/books");
    setBooks(res.data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        📚 Book Inventory
      </Typography>
      <AddBookForm onBookAdded={fetchBooks} />
      <Box mt={3}>
        <BookList books={books} onUpdate={fetchBooks} />
      </Box>
    </Container>
  );
}

export default App;
