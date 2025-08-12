import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css";
import { BooksProvider } from "./context/BooksContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BooksProvider>
      <App />
    </BooksProvider>
  </React.StrictMode>
);
// This code initializes the React application, applying global styles and providing the BooksContext to the entire app. 
// It uses ReactDOM to render the App component into the root element of the HTML document, ensuring that the application is ready for user interaction. 
// The BooksProvider wraps the App component, allowing all components within the app to access the books data and functions defined in the BooksContext. 
// The global styles are imported from a CSS file, ensuring consistent styling across the application.
// The use of React.StrictMode helps identify potential problems in the application during development, enhancing code quality and performance.
// This setup is essential for building a React application that manages a list of books, allowing users to view, add, and manage book details effectively.
// The BooksProvider component is crucial for managing the state of books, providing a context that can be accessed by any component in the application. 
// This allows for a clean separation of concerns, making the application more modular and easier to maintain. 
// The global styles ensure that the application has a consistent look and feel, enhancing user experience. 
// Overall, this code sets up the foundation for a React application that can be extended with additional features and components as needed.