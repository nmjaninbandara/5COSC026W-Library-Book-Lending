import { Link } from 'react-router-dom'
import { BookOpen, ArrowRight } from 'lucide-react'
import BorrowingCard from '../components/books/BorrowingCard'
import useLibrary from '../hooks/useLibrary'
import '../styles/MyBorrowings.css'

function MyBorrowings() {
  const {
    books,
    borrowings,
    loading,
    error
  } = useLibrary()

  // Loading state
  if (loading) {
    return <p role="status">Loading borrowings...</p>
  }

  // Error handling
  if (error) {
    return (
      <p className="error-message" role="alert">
        {error}
      </p>
    )
  }

  return (
    <div className="borrowings-page">

      {/* Page Header */}
      <header className="borrowings-header">
        <h1>My Borrowings</h1>

        <p>
          Manage your borrowed books and keep track
          of their return dates.
        </p>
      </header>

      {/* Borrowing Summary */}
      <div className="borrowing-summary">
        <div className="summary-icon">
          <BookOpen size={30} />
        </div>

        <div>
          <p>Currently Borrowed</p>

          <h2 aria-live="polite">
            {borrowings.length}
            {' '}
            {borrowings.length === 1 ? 'Book' : 'Books'}
          </h2>
        </div>
      </div>

      {/* Borrowed Books */}
      {borrowings.length > 0 ? (
        <section className="borrowings-list">

          <h2>Borrowed Books</h2>

          {borrowings.map((borrowing) => {
            const book = books.find(
              (item) => item.id === borrowing.bookId
            )

            if (!book) {
              return null
            }

            return (
              <BorrowingCard
                key={borrowing.bookId}
                book={book}
                borrowing={borrowing}
              />
            )
          })}

        </section>
      ) : (

        /* Empty State */
        <div className="empty-borrowings">
          <div className="empty-icon">
            <BookOpen size={54} />
          </div>

          <h2>No borrowed books</h2>

          <p>
            You haven't borrowed any books yet.
            Explore our catalogue to find your next book.
          </p>

          <Link
            to="/books"
            className="browse-books-button"
          >
            Browse Books
            <ArrowRight size={18} />
          </Link>
        </div>
      )}

      <p className="borrowings-note">
        Borrowing period: 14 days.
        Borrowing records reset when you refresh the page.
      </p>

    </div>
  )
}

export default MyBorrowings