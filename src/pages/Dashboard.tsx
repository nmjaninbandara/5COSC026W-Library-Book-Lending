import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Check, Clock, ArrowRight } from 'lucide-react'
import StatCard from '../components/common/StatCard'
import BookCard from '../components/books/BookCard'
import { getBooks } from '../services/bookService'
import type { Book } from '../types/Book'
import '../styles/Dashboard.css'

function Dashboard() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getBooks()
      .then((data) => {
        if (active) {
          setBooks(data)
        }
      })
      .catch(() => {
        if (active) {
          setError('Unable to load books. Please try again.')
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const totalBooks = books.length

  const availableBooks = books.filter(
    (book) => book.available
  ).length

  const borrowedBooks = totalBooks - availableBooks

  if (loading) {
    return <p role="status">Loading books...</p>
  }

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
          <div className="user-avatar">JB</div>
          <span>Janin Bandara</span>
        </div>
      </header>

      {/* Welcome Section */}
      <section className="welcome-section">
        <div>
          <h1>Welcome back, Janin!</h1>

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
      <section className="stats-grid" aria-label="Library statistics">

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

      {/* Discover Books */}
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