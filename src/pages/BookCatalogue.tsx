import { useEffect, useState } from 'react'
import { Search, RotateCcw } from 'lucide-react'
import BookCard from '../components/books/BookCard'
import { getBooks } from '../services/bookService'
import type { Book } from '../types/Book'
import '../styles/BookCatalogue.css'

function BookCatalogue() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [availability, setAvailability] = useState('All')
  const [sortBy, setSortBy] = useState('default')

  // Load books from JSON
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

  // Get unique categories
  const categories = [
    ...new Set(books.map((book) => book.category))
  ]

  // Search and filter books
  const searchTerm = search.trim().toLowerCase()

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm) ||
      book.author.toLowerCase().includes(searchTerm)

    const matchesCategory =
      category === 'All' || book.category === category

    const matchesAvailability =
      availability === 'All' ||
      (availability === 'Available' && book.available) ||
      (availability === 'On loan' && !book.available)

    return (
      matchesSearch &&
      matchesCategory &&
      matchesAvailability
    )
  })

  // Sort books
  if (sortBy === 'title-asc') {
    filteredBooks.sort((a, b) =>
      a.title.localeCompare(b.title)
    )
  } else if (sortBy === 'title-desc') {
    filteredBooks.sort((a, b) =>
      b.title.localeCompare(a.title)
    )
  } else if (sortBy === 'rating') {
    filteredBooks.sort(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0)
    )
  } else if (sortBy === 'newest') {
    filteredBooks.sort(
      (a, b) => b.publishedYear - a.publishedYear
    )
  } else if (sortBy === 'oldest') {
    filteredBooks.sort(
      (a, b) => a.publishedYear - b.publishedYear
    )
  }

  // Reset all filters
  function clearFilters() {
    setSearch('')
    setCategory('All')
    setAvailability('All')
    setSortBy('default')
  }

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
    <div className="catalogue-page">

      {/* Page Header */}
      <header className="catalogue-header">
        <h1>Book Catalogue</h1>

        <p>
          Explore our collection and find your next favourite book.
        </p>
      </header>

      {/* Search and Filters */}
      <section
        className="catalogue-controls"
        aria-label="Search and filter books"
      >
        <div className="search-box">
          <Search size={21} aria-hidden="true" />

          <input
            type="search"
            placeholder="Search books by title or author..."
            aria-label="Search books by title or author"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className="filter-row">

          {/* Category Filter */}
          <select
            aria-label="Filter by category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="All">All Categories</option>

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Availability Filter */}
          <select
            aria-label="Filter by availability"
            value={availability}
            onChange={(event) =>
              setAvailability(event.target.value)
            }
          >
            <option value="All">All Availability</option>
            <option value="Available">Available</option>
            <option value="On loan">On loan</option>
          </select>

          {/* Sorting */}
          <select
            aria-label="Sort books"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="default">Default Order</option>
            <option value="title-asc">Title A–Z</option>
            <option value="title-desc">Title Z–A</option>
            <option value="rating">Highest Rating</option>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>

          {/* Clear Filters */}
          <button
            type="button"
            className="clear-button"
            onClick={clearFilters}
          >
            <RotateCcw size={17} />
            Clear Filters
          </button>

        </div>
      </section>

      {/* Results Count */}
      <div className="results-count" aria-live="polite">
        Showing <strong>{filteredBooks.length}</strong> of{' '}
        <strong>{books.length}</strong> books
      </div>

      {/* Book Collection */}
      {filteredBooks.length > 0 ? (
        <div className="catalogue-grid">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
            />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <Search size={48} aria-hidden="true" />

          <h2>No books found</h2>

          <p>
            Try a different search or change your filters.
          </p>

          <button
            type="button"
            className="clear-button"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      )}

    </div>
  )
}

export default BookCatalogue