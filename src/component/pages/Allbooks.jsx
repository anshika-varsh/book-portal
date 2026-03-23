import axios from "axios";
import { useEffect, useState } from "react";
import BookCard from "../Bookcard";

import { setDoc, doc } from "firebase/firestore";
import { db } from "../../config/firebase";

export default function AllBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setloading] = useState(true);
  const [savedBooks, setSavedBooks] = useState([]);
  useEffect(() => {
    axios
      .get("https://openlibrary.org/search.json?q=javascript")
      .then((res) => {
        setBooks(res.data.docs || []);
        setloading(false);
      })
      .catch((error) => console.error(error));
  }, []);
  console.log(books);

  const saveBook = async (book) => {
    try {
      // Create a document with all book data
      const bookData = {
        ...book,
        bookKey: book.key, // Store the key as a field
        addedAt: new Date()
      };
      await setDoc(doc(db, "favorites", book.key), bookData);
      alert("Book added to favorites ⭐");
      // track saved books
      setSavedBooks([...savedBooks, book.key]);
    } catch (error) {
      console.error("Error saving book:", error);
      alert("Failed to add book to favorites. Please try again.");
    }
  };
 

  return (
    <div className="container mt-4">
      <h2 className="text-danger text-center mb-4">All Books</h2>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary"></div>
          <p>Loading Books...</p>
        </div>
      ) : (
        <div className="row">
          {books.map((book) => (
            <BookCard
              key={book.key}
              book={book}
              buttonText={
                savedBooks.includes(book.key) ? "Saved ✅" : "⭐ Favorite"
              }
              disabled={savedBooks.includes(book.key)}
              onAction={saveBook}
            />
          ))}
        </div>
      )}
    </div>
  );
}