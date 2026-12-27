import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, Check, Clock, Star } from 'lucide-react'
import type { Book } from '../../types/Book'
import '../../styles/BookCard.css'

interface BookCardProps {
  book: Book
}

function BookCard({ book }: BookCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <article className="book-card">
      <Link
        to={`/books/${book.id}`}
        className="book-card-link"
      >
        <div className="book-cover">
          {imageError ? (
            <div className="book-placeholder">
              <BookOpen size={48} />
              <span>{book.title}</span>
            </div>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}${book.coverImage}`}
              alt={`Cover of ${book.title}`}
              loading="lazy"
              onError={() => setImageError(true)}
            />
          )}
        </div>

        <div className="book-info">
          <h3>{book.title}</h3>

          <p className="book-author">
            {book.author}
          </p>

          <div className="book-rating">
            <Star size={17} fill="currentColor" />

            <span>
              {book.rating != null
                ? book.rating.toFixed(2)
                : 'Not rated'}
            </span>
          </div>

          <span
            className={`book-status ${
              book.available ? 'available' : 'on-loan'
            }`}
          >
            {book.available ? (
              <Check size={15} />
            ) : (
              <Clock size={15} />
            )}

            {book.available ? 'Available' : 'On loan'}
          </span>
        </div>
      </Link>
    </article>
  )
}

export default BookCard