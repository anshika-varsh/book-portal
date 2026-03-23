import { useEffect, useState } from "react";
import BookCard from "../Bookcard";

import { getDocs, collection, doc,deleteDoc } from "firebase/firestore";
import { db } from "../../config/firebase";

export default function FavoriteBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setloading] = useState(true); 
  useEffect(() => {
    const fetchFavorites = async () => {
      const snapshot = await getDocs(collection(db, "favorites"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setBooks(data);
      setloading(false);
    };

    fetchFavorites();
  }, []); 

  const removeBook = async (book) => {
    try {
      // Use bookKey if it exists, otherwise use the document id
      const docId = book.bookKey || book.key || Object.keys(book)[0];
      await deleteDoc(doc(db, "favorites", docId));
      alert("Book removed from favorites ❌");
      setBooks(books.filter((b) => (b.bookKey || b.key) !== (book.bookKey || book.key)));
    } catch (error) {
      console.error("Error removing book:", error);
      alert("Failed to remove book. Please try again.");
    }
  };
 

  return (
    <div className="container mt-4">
      <h2 className="text-danger text-center mb-4">Favorite Books</h2>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary"></div>
          <p>Loading Books...</p>
        </div>
      ) : (
        <div className="row">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              buttonText={
                "Remove Book"
              }
              onAction={removeBook}
            />
          ))}
        </div>
      )}
    </div>
  );
}