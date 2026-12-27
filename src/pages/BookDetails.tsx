import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Hash,
  Star,
  Tag
} from 'lucide-react'
import { getBooks } from '../services/bookService'
import type { Book } from '../types/Book'
import '../styles/BookDetails.css'

function BookDetails() {
  const { id } = useParams()

  const [book, setBook] = useState<Book | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [imageError, setImageError] = useState(false)

  useEffect(() => {
    let active = true

    setLoading(true)
    setError('')
    setImageError(false)

    getBooks()
      .then((data) => {
        if (active) {
          const selectedBook = data.find(
            (item) => String(item.id) === id
          )

          setBook(selectedBook ?? null)
        }
      })
      .catch(() => {
        if (active) {
          setError('Unable to load book details.')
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
  }, [id])

  if (loading) {
    return <p role="status">Loading book details...</p>
  }

  if (error) {
    return (
      <p className="error-message" role="alert">
        {error}
      </p>
    )
  }

  if (!book) {
    return (
      <div className="book-not-found">
        <BookOpen size={60} />

        <h1>Book not found</h1>

        <p>The requested book does not exist.</p>

        <Link to="/books" className="back-link">
          <ArrowLeft size={18} />
          Back to Catalogue
        </Link>
      </div>
    )
  }

  return (
    <div className="book-details-page">

      {/* Back Button */}
      <Link to="/books" className="back-link">
        <ArrowLeft size={20} />
        Back to Catalogue
      </Link>

      <div className="details-container">

        {/* Book Cover */}
        <div className="details-cover">
          {imageError ? (
            <div className="details-placeholder">
              <BookOpen size={70} />
              <span>{book.title}</span>
            </div>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}${book.coverImage}`}
              alt={`Cover of ${book.title}`}
              onError={() => setImageError(true)}
            />
          )}
        </div>

        {/* Book Information */}
        <div className="details-content">

          <span
            className={`details-status ${
              book.available ? 'available' : 'on-loan'
            }`}
          >
            {book.available ? (
              <Check size={16} />
            ) : (
              <Clock size={16} />
            )}

            {book.available ? 'Available' : 'On loan'}
          </span>

          <h1>{book.title}</h1>

          <p className="details-author">
            By {book.author}
          </p>

          {/* Rating */}
          <div className="details-rating">
            <Star size={22} fill="currentColor" />

            <span>
              {book.rating != null
                ? `${book.rating.toFixed(2)} / 5`
                : 'Not rated'}
            </span>
          </div>

          {/* Book Metadata */}
          <div className="details-metadata">

            <div className="metadata-item">
              <Tag size={20} />

              <div>
                <p>Category</p>
                <strong>{book.category}</strong>
              </div>
            </div>

            <div className="metadata-item">
              <Calendar size={20} />

              <div>
                <p>Published Year</p>
                <strong>{book.publishedYear}</strong>
              </div>
            </div>

            <div className="metadata-item">
              <Hash size={20} />

              <div>
                <p>ISBN</p>
                <strong>{book.isbn}</strong>
              </div>
            </div>

          </div>

          {/* Description */}
          <div className="details-description">
            <h2>About this book</h2>

            <p>{book.description}</p>
          </div>

          {/* Borrow Button */}
          <button
            type="button"
            className="borrow-button"
            disabled={!book.available}
            onClick={() => alert('Borrowing will be added in Step 12.')}
          >
            <BookOpen size={21} />

            {book.available
              ? 'Borrow Book'
              : 'Currently Unavailable'}
          </button>

        </div>
      </div>
    </div>
  )
}

export default BookDetails