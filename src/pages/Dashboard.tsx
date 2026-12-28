import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import BookCard from '../components/books/BookCard'
import BorrowingCard from '../components/books/BorrowingCard'
import useAuth from '../hooks/useAuth'
import useLibrary from '../hooks/useLibrary'
import '../styles/Dashboard.css'

export default function Dashboard() {
  const { user } = useAuth()
  const { books, borrowings, loading, error } = useLibrary()
  const name = user?.name.trim() || 'Reader'
  const parts = name.split(/\s+/)
  const initials = parts.slice(0, 2).map(part => part.charAt(0)).join('').toUpperCase()
  const total = books.length
  const available = books.filter(book => book.available).length
  const loans = borrowings.flatMap(borrowing => {
    const book = books.find(item => item.id === borrowing.bookId)
    return book ? [{ book, borrowing }] : []
  })

  if (loading) return <p role="status">Loading books…</p>
  if (error) return <p className="error-message" role="alert">{error}</p>

  return (
    <div className="libora-home">
      <header className="home-header">
        <h1>Home</h1>
        <div className="home-profile">
          <span aria-hidden="true">{initials}</span>
          {name}
        </div>
      </header>

      <div className="home-body">
        <div className="home-welcome">
          <h2>Welcome back, {parts[0]}!</h2>
          <p>Explore the university library, borrow the books you need, and keep track of your borrowings — all in one place.</p>
        </div>

        <section className="home-stats" aria-label="Library statistics" aria-live="polite">
          <div className="home-total"><strong>{total}</strong>Total books</div>
          <div className="home-breakdown">
            <div className="home-labels">
              <span>{available} Available</span>
              <span>{total - available} On loan</span>
            </div>
            <div className="home-track" aria-hidden="true">
              {total > 0 && <div style={{ width: (available / total * 100) + '%' }} />}
            </div>
          </div>
        </section>

        <section aria-labelledby="loans-heading">
          <div className="home-heading">
            <h2 id="loans-heading">My Borrowings</h2>
            <Link to="/borrowings" aria-label="View all my borrowings">View all <ArrowRight size={18} /></Link>
          </div>
          <div className="home-loans">
            {loans.length === 0 && (
              <p className="home-empty">You have no borrowed books. <Link to="/books">Browse books</Link></p>
            )}
            {loans.slice(0, 2).map(({ book, borrowing }) => (
              <BorrowingCard key={book.id} book={book} borrowing={borrowing} />
            ))}
          </div>
        </section>

        <section aria-labelledby="shelf-heading">
          <div className="home-heading">
            <h2 id="shelf-heading">The Bookshelf</h2>
            <Link to="/books" aria-label="View all books">View all <ArrowRight size={18} /></Link>
          </div>
          <div className="home-shelf">
            {books.slice(0, 4).map(book => <BookCard key={book.id} book={book} />)}
          </div>
          {total === 0 && <p className="home-empty">The catalogue is empty.</p>}
        </section>
      </div>
    </div>
  )
}
