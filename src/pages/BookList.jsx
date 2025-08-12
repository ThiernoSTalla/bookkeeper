import { Link } from "react-router-dom";
import { useBooks } from "../context/BooksContext";

// BookList component that displays a list of books
export default function BookList() {
    const { books, removeBook } = useBooks();
    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">Liste des livres</h2>
            <ul className="space-y-2">
                {books.map(book => (
                    <li key={book.id} className="fllex justify-between items-center p-2 border rounded">
                        <div>
                            <Link to={`/books/${book.id}`} className="text-blue-60 hover:underline">
                                {book.title}
                            </Link>
                            <p className="text-sm text-gray-600">{book.author}</p>
                        </div>
                        <button onClick={() => removeBook(book.id)} className="bg-red-500 text-white px-2 py-1 rounded">
                            Supprimer
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}