import { useState } from 'react'
import {
  BookOpen,
  Calendar,
  Clock,
  RotateCcw
} from 'lucide-react'
import type { Book } from '../../types/Book'
import type { Borrowing } from '../../types/Borrowing'
import useLibrary from '../../hooks/useLibrary'
import '../../styles/BorrowingCard.css'

interface BorrowingCardProps {
  book: Book
  borrowing: Borrowing
}

function BorrowingCard({
  book,
  borrowing
}: BorrowingCardProps) {
  const { returnBook } = useLibrary()

  const [imageError, setImageError] = useState(false)

  // Calculate remaining calendar days
  const today = new Date()
  const dueDate = new Date(borrowing.dueDate)

  const todayTime = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  )

  const dueTime = Date.UTC(
    dueDate.getFullYear(),
    dueDate.getMonth(),
    dueDate.getDate()
  )

  const remainingDays =
    (dueTime - todayTime) / (1000 * 60 * 60 * 24)

  // Return book
  function handleReturn() {
    const confirmed = window.confirm(
      `Do you want to return "${book.title}"?`
    )

    if (confirmed) {
      returnBook(book.id)
    }
  }

  return (
    <article className="borrowing-card">

      {/* Book Information */}
      <div className="borrowing-book">

        <div className="borrowing-cover">
          {imageError ? (
            <BookOpen size={28} />
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}${book.coverImage}`}
              alt={`Cover of ${book.title}`}
              onError={() => setImageError(true)}
            />
          )}
        </div>

        <div className="borrowing-info">
          <h3>{book.title}</h3>
          <p>{book.author}</p>
        </div>

      </div>

      {/* Borrowing Date */}
      <div className="borrowing-date">
        <Calendar size={19} />

        <div>
          <p>Borrowed on</p>

          <strong>
            {new Date(
              borrowing.borrowDate
            ).toLocaleDateString('en-GB')}
          </strong>
        </div>
      </div>

      {/* Due Date */}
      <div className="borrowing-date">
        <Calendar size={19} />

        <div>
          <p>Due date</p>

          <strong>
            {dueDate.toLocaleDateString('en-GB')}
          </strong>
        </div>
      </div>

      {/* Remaining Days */}
      <div
        className={`remaining-days ${
          remainingDays < 0
            ? 'overdue'
            : remainingDays <= 3
              ? 'due-soon'
              : 'normal'
        }`}
      >
        <Clock size={16} />

        {remainingDays < 0
          ? `Overdue by ${Math.abs(remainingDays)} ${
              remainingDays === -1 ? 'day' : 'days'
            }`
          : remainingDays === 0
            ? 'Due today'
            : `${remainingDays} ${
                remainingDays === 1 ? 'day' : 'days'
              } left`}
      </div>

      {/* Return Button */}
      <button
        type="button"
        className="return-button"
        onClick={handleReturn}
        aria-label={`Return ${book.title}`}
      >
        <RotateCcw size={17} />
        Return
      </button>

    </article>
  )
}

export default BorrowingCard