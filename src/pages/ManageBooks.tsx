import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
  Check,
  Clock
} from 'lucide-react'
import useLibrary from '../hooks/useLibrary'
import type { Book } from '../types/Book'
import '../styles/ManageBooks.css'

function ManageBooks() {
  const {
    books,
    loading,
    error,
    deleteBook
  } = useLibrary()

  const [search, setSearch] = useState('')
  const [message, setMessage] = useState('')

  // Search books
  const searchTerm = search.trim().toLowerCase()

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm) ||
    book.author.toLowerCase().includes(searchTerm) ||
    book.isbn.includes(searchTerm)
  )

  // Delete a book
  function handleDelete(book: Book) {
    if (!book.available) {
      return
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${book.title}"?`
    )

    if (confirmed) {
      deleteBook(book.id)
      setMessage(`"${book.title}" was deleted successfully.`)
    }
  }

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
    <div className="manage-page">

      {/* Page Header */}
      <header className="manage-header">
        <div>
          <h1>Manage Books</h1>

          <p>
            Add, edit and manage your library collection.
          </p>
        </div>

        <button
          type="button"
          className="add-book-button"
          disabled
        >
          <Plus size={20} />
          Add Book
        </button>
      </header>

      {/* Success Message */}
      {message && (
        <div className="manage-success" role="status">
          <Check size={20} />
          {message}
        </div>
      )}

      {/* Search Section */}
      <div className="manage-controls">

        <div className="manage-search">
          <Search size={20} aria-hidden="true" />

          <input
            type="search"
            placeholder="Search by title, author or ISBN..."
            aria-label="Search by title, author or ISBN"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setMessage('')
            }}
          />
        </div>

        <p className="manage-count" aria-live="polite">
          Showing <strong>{filteredBooks.length}</strong> of{' '}
          <strong>{books.length}</strong> books
        </p>

      </div>

      {/* Books Table */}
      {filteredBooks.length > 0 ? (
        <div className="table-container">

          <table className="books-table">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Book</th>
                <th scope="col">Category</th>
                <th scope="col">ISBN</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredBooks.map((book) => (
                <tr key={book.id}>

                  {/* Book ID */}
                  <td>{book.id}</td>

                  {/* Book Information */}
                  <td>
                    <div className="table-book">

                      <img
                        src={`${import.meta.env.BASE_URL}${book.coverImage}`}
                        alt={`Cover of ${book.title}`}
                        className="table-cover"
                        onError={(event) => {
                          event.currentTarget.style.display = 'none'
                        }}
                      />

                      <div>
                        <h3>{book.title}</h3>
                        <p>{book.author}</p>
                      </div>

                    </div>
                  </td>

                  {/* Category */}
                  <td>{book.category}</td>

                  {/* ISBN */}
                  <td>{book.isbn}</td>

                  {/* Status */}
                  <td>
                    <span
                      className={`manage-status ${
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
                  </td>

                  {/* Action Buttons */}
                  <td>
                    <div className="action-buttons">

                      <Link
                        to={`/books/${book.id}`}
                        className="action-button view-button"
                        aria-label={`View ${book.title}`}
                        title="View Book"
                      >
                        <Eye size={18} />
                      </Link>

                      <button
                        type="button"
                        className="action-button edit-button"
                        aria-label={`Edit ${book.title}`}
                        title="Edit Book"
                        disabled
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        type="button"
                        className="action-button delete-button"
                        onClick={() => handleDelete(book)}
                        disabled={!book.available}
                        aria-label={`Delete ${book.title}`}
                        title={
                          book.available
                            ? 'Delete Book'
                            : 'Cannot delete a borrowed book'
                        }
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>

        </div>
      ) : (
        <div className="manage-empty">
          <Search size={45} />

          <h2>No books found</h2>

          <p>Try another book title, author or ISBN.</p>
        </div>
      )}

      <p className="manage-note">
        Books currently on loan cannot be deleted.
        Changes reset when the page is refreshed.
      </p>

    </div>
  )
}

export default ManageBooks