function BookCard({ book, buttonText, onAction, disabled }) {
  const coverUrl = book.cover_i ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg` : 'https://via.placeholder.com/150x200?text=No+Cover';

  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-sm h-100">
        <img src={coverUrl} className="card-img-top" alt={book.title} style={{ height: '200px', objectFit: 'cover' }} />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{book.title}</h5>

          <p className="card-text">
            <strong>Author:</strong> {book.author_name?.[0] || 'Unknown'} <br />
            <strong>Year:</strong> {book.first_publish_year || 'N/A'}
          </p>

          <button
            className="btn btn-primary mt-auto"
            disabled={disabled}
            onClick={() => onAction(book)}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookCard;