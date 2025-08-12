// src/pages/AddBook.jsx
import { useState } from "react";
import { useBooks } from "../context/BooksContext";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
    const { addBook } = useBooks();
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (!title.trim() || !author.trim()) return;
        addBook(title, author);
        navigate("/");
    }
    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Ajouter un livre</h2>
            <form onSubmit="handleSubmit" className="space-y-4">
                <input type="text"
                    placeholder="Titre du livre"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-2 border" />
                <input type="text"
                    placeholder="Auteur"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full p-2 border" />
                <button className="bg-cyan-600 text-white px-4 py-2 rounded hover:bg-orange-700">
                    Ajouter
                </button>
            </form>
        </div>
    );
}