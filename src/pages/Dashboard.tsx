import { Link } from 'react-router-dom'
import {
  BookOpen,
  Check,
  Clock,
  ArrowRight
} from 'lucide-react'
import StatCard from '../components/common/StatCard'
import BookCard from '../components/books/BookCard'
import BorrowingCard from '../components/books/BorrowingCard'
import useLibrary from '../hooks/useLibrary'
import useAuth from '../hooks/useAuth'
import '../styles/Dashboard.css'

function Dashboard() {
  // Authentication information
  const { user } = useAuth()

  const firstName = user?.name.split(' ')[0] ?? 'User'

  const initials = user?.name
    .split(' ')
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase() ?? 'U'

  // Library information
  const {
    books,
    borrowings,
    loading,
    error
  } = useLibrary()

  // Calculate library statistics
  const totalBooks = books.length

  const availableBooks = books.filter(
    (book) => book.available
  ).length

  const borrowedBooks = totalBooks - availableBooks

  // Loading state
  if (loading) {
    return <p role="status">Loading books...</p>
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
    <div className="dashboard">

      {/* Dashboard Header */}
      <header className="dashboard-header">
        <h2>Dashboard</h2>

        <div className="user-profile">
          <div className="user-avatar">
            {initials}
          </div>

          <span>{user?.name}</span>
        </div>
      </header>

      {/* Welcome Section */}
      <section className="welcome-section">
        <div>
          <h1>Welcome back, {firstName}!</h1>

          <p>
            Explore the university library, borrow the books
            you need, and keep track of your borrowings
            — all in one place.
          </p>
        </div>

        <div className="welcome-icon">
          <BookOpen size={110} strokeWidth={1.5} />
        </div>
      </section>

      {/* Library Statistics */}
      <section
        className="stats-grid"
        aria-label="Library statistics"
      >
        <StatCard
          title="Total books"
          value={totalBooks}
          icon={BookOpen}
          variant="purple"
        />

        <StatCard
          title="Available"
          value={availableBooks}
          icon={Check}
          variant="green"
        />

        <StatCard
          title="On loan"
          value={borrowedBooks}
          icon={Clock}
          variant="orange"
        />
      </section>

      {/* My Borrowings Section */}
      <section className="dashboard-borrowings">

        <div className="section-header">
          <h2>My Borrowings</h2>

          <Link to="/borrowings" className="view-all">
            View all
            <ArrowRight size={18} />
          </Link>
        </div>

        {borrowings.length > 0 ? (
          <div className="dashboard-borrowing-list">

            {borrowings.slice(0, 2).map((borrowing) => {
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

          </div>
        ) : (
          <div className="dashboard-empty">
            <BookOpen size={30} />

            <p>You have no borrowed books.</p>

            <Link to="/books">
              Browse Books
            </Link>
          </div>
        )}

      </section>

      {/* Discover Books Section */}
      <section className="discover-section">

        <div className="section-header">
          <h2>Discover Books</h2>

          <Link to="/books" className="view-all">
            View all
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="discover-grid">
          {books.slice(0, 4).map((book) => (
            <BookCard
              key={book.id}
              book={book}
            />
          ))}
        </div>

      </section>

    </div>
  )
}

export default Dashboard