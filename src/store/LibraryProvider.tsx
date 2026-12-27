import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { LibraryContext } from './LibraryContext'
import { getBooks } from '../services/bookService'
import type { Book } from '../types/Book'
import type { Borrowing } from '../types/Borrowing'

interface LibraryProviderProps {
  children: ReactNode
}

function LibraryProvider({ children }: LibraryProviderProps) {
  const [libraryBooks, setLibraryBooks] = useState<Book[]>([])
  const [borrowings, setBorrowings] = useState<Borrowing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load books from JSON
  useEffect(() => {
    let active = true

    getBooks()
      .then((data) => {
        if (active) {
          setLibraryBooks(data)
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

  // Update availability using current borrowings
  const books = libraryBooks.map((book) => ({
    ...book,
    available:
      book.available &&
      !borrowings.some(
        (borrowing) => borrowing.bookId === book.id
      )
  }))

  // Borrow a book
  function borrowBook(bookId: number) {
    const selectedBook = books.find(
      (book) => book.id === bookId
    )

    if (!selectedBook || !selectedBook.available) {
      return
    }

    const today = new Date()

    const dueDate = new Date(today)
    dueDate.setDate(dueDate.getDate() + 14)

    const newBorrowing: Borrowing = {
      bookId: bookId,
      borrowDate: today.toISOString(),
      dueDate: dueDate.toISOString()
    }

    setBorrowings((previous) => {
      const alreadyBorrowed = previous.some(
        (item) => item.bookId === bookId
      )

      if (alreadyBorrowed) {
        return previous
      }

      return [...previous, newBorrowing]
    })
  }

  // Return a book
  function returnBook(bookId: number) {
    setBorrowings((previous) =>
      previous.filter(
        (borrowing) => borrowing.bookId !== bookId
      )
    )
  }

  return (
    <LibraryContext.Provider
      value={{
        books,
        borrowings,
        loading,
        error,
        borrowBook,
        returnBook
      }}
    >
      {children}
    </LibraryContext.Provider>
  )
}

export default LibraryProvider