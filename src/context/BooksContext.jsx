import { createContext, useContext, useState } from "react";

const BooksContext = createContext();

export function BooksProvider({ children }) {
    const [books, setBooks] = useState([
        { id: 1, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry" },
        { id: 2, title: "Harry Potter", author: "J.K. Rowling" },
        { id: 3, title: "Le Seigneur des Anneaux", author: "J.R.R. Tolkien" },
    ]);

    function addBook(title, author){
        const newBook = {
            id: books.length + 1,
            title,
            author
        };
        setBooks([...books, newBook]);
    }

    function removeBook(id) {
        setBooks(books.filter(book => book.id !== id));
    }

    return (
        <BooksContext.Provider value={{ books, addBook, removeBook }}>
            {children}
        </BooksContext.Provider>
    );
}
export function useBooks() {
    return useContext(BooksContext);
}