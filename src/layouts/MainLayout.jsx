// src/layouts/MainLayout.jsx
import { Link, Outlet } from 'react-router-dom';

// MainLayout component that provides a consistent layout for the application
// It includes a navigation bar with links to the home page and the add book page
// The Outlet component is used to render the child routes defined in the App component
// This allows for a clean separation of concerns, making the application modular and easy to maintain
export default function MainLayout() {
    return (
        <div>
            {/* Header */}
            <header className="bg-white shadow">
                <div className='max-w-5xl mx-auto px-4 py-4 flex justify-between items-center'>
                    <h1 className="text-3xl font-bold">Bookkeeper</h1>
                    <nav className="flex gap-6">
                        <Link to="/" className="hover:text-blue-600">Accueil</Link>
                        <Link to="/books" className="hover:text-blue-600">Liste des livres</Link>
                        <Link to="/add" className="hover:text-blue-600">Ajouter un livre</Link>
                        <Link to="/about" className="hover:text-blue-600">À propos</Link>
                    </nav>
                </div>
            </header>

            {/* Contenu */}
            <main className='flex-1 max-w-5xl mx-auto px-4 py-6'>
                <Outlet />
            </main>
            {/* Footer */}
            <footer className="bg-gray-100 border-t mt-8 text-center py-4 text-gray-500 text-sm">
                © {new Date().getFullYear()} Bookkeeper. Tous droits réservés
            </footer>
        </div>
    );
}