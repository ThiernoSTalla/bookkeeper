// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Importing necessary components
import MainLayout from "./layouts/MainLayout";
import BookDetail from "./pages/BookDetail";
import AddBook from "./pages/AddBook";
import BookList from "./pages/BookList";
import Home from "./pages/Home";
import About from "./pages/about";

// App component that sets up the routing for the application
// It uses BrowserRouter to manage the routing and defines routes for the main layout, book details, adding a book, and listing books
// The MainLayout component wraps the routes to provide a consistent layout across different pages
// The BookDetail component displays details of a specific book based on the book ID from the URL parameters
// The AddBook component allows users to add a new book to the list
// The BookList component displays a list of all books available in the application
// This structure allows for a clean separation of concerns, making the application modular and easy to maintain
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/books" element={<BookList />} />
          <Route path="/" element={<Home />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/add" element={<AddBook />} />
          <Route path="/about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
