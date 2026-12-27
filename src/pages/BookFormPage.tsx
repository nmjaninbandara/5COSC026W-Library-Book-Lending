import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import BookForm from '../components/books/BookForm'
import useLibrary from '../hooks/useLibrary'
import '../styles/BookForm.css'

function BookFormPage() {
  const { id } = useParams()

  const { books, loading, error } = useLibrary()

  const isEditing = id !== undefined

  const selectedBook = books.find(
    (book) => String(book.id) === id
  )

  if (loading) {
    return <p role="status">Loading...</p>
  }

  if (error) {
    return (
      <p className="error-message" role="alert">
        {error}
      </p>
    )
  }

  if (isEditing && !selectedBook) {
    return (
      <div className="book-not-found">
        <h1>Book not found</h1>

        <Link to="/manage" className="back-link">
          <ArrowLeft size={18} />
          Back to Manage Books
        </Link>
      </div>
    )
  }

  return (
    <div className="book-form-page">

      <Link to="/manage" className="back-link">
        <ArrowLeft size={20} />
        Back to Manage Books
      </Link>

      <header className="form-page-header">

        <h1>
          {isEditing ? 'Edit Book' : 'Add New Book'}
        </h1>

        <p>
          {isEditing
            ? 'Update the existing book information.'
            : 'Enter the details of the new book.'}
        </p>

      </header>

      <BookForm
        key={selectedBook?.id ?? 'new'}
        book={selectedBook}
      />

    </div>
  )
}

export default BookFormPage