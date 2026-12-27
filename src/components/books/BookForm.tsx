import { useState } from 'react'
import type { FormEvent } from 'react'
import { Save, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useLibrary from '../../hooks/useLibrary'
import type { Book } from '../../types/Book'
import '../../styles/BookForm.css'

interface BookFormProps {
  book?: Book
}

function BookForm({ book }: BookFormProps) {
  const { books, addBook, updateBook } = useLibrary()

  const navigate = useNavigate()

  const [title, setTitle] = useState(book?.title ?? '')
  const [author, setAuthor] = useState(book?.author ?? '')
  const [category, setCategory] = useState(book?.category ?? '')
  const [isbn, setIsbn] = useState(book?.isbn ?? '')

  const [publishedYear, setPublishedYear] = useState(
    book?.publishedYear.toString() ?? ''
  )

  const [rating, setRating] = useState(
    book?.rating?.toString() ?? ''
  )

  const [description, setDescription] = useState(
    book?.description ?? ''
  )

  const [coverImage, setCoverImage] = useState(
    book?.coverImage ?? ''
  )

  const [errors, setErrors] = useState<Record<string, string>>({})

  const isEditing = book !== undefined

  // Form validation
  function validateForm() {
    const validationErrors: Record<string, string> = {}

    if (!title.trim()) {
      validationErrors.title = 'Book title is required.'
    }

    if (author.trim().length < 2) {
      validationErrors.author =
        'Author name must contain at least 2 characters.'
    }

    if (!category) {
      validationErrors.category = 'Please select a category.'
    }

    if (!/^\d{13}$/.test(isbn.trim())) {
      validationErrors.isbn =
        'ISBN must contain exactly 13 digits.'
    } else if (
      books.some(
        (item) =>
          item.isbn === isbn.trim() &&
          item.id !== book?.id
      )
    ) {
      validationErrors.isbn =
        'This ISBN already exists.'
    }

    const currentYear = new Date().getFullYear()

    if (
      !publishedYear ||
      !Number.isInteger(Number(publishedYear)) ||
      Number(publishedYear) < 1000 ||
      Number(publishedYear) > currentYear
    ) {
      validationErrors.publishedYear =
        `Enter a valid year between 1000 and ${currentYear}.`
    }

    if (
      rating !== '' &&
      (
        !Number.isFinite(Number(rating)) ||
        Number(rating) < 0 ||
        Number(rating) > 5
      )
    ) {
      validationErrors.rating =
        'Rating must be between 0 and 5.'
    }

    if (description.trim().length < 10) {
      validationErrors.description =
        'Description must contain at least 10 characters.'
    }

    if (
      coverImage.trim() &&
      !/^images\/[\w.-]+\.(jpg|jpeg|png|webp)$/i.test(
        coverImage.trim()
      )
    ) {
      validationErrors.coverImage =
        'Use a valid image path such as images/my-book.jpg.'
    }

    setErrors(validationErrors)

    return Object.keys(validationErrors).length === 0
  }

  // Submit form
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    const bookData: Omit<Book, 'id'> = {
      title: title.trim(),
      author: author.trim(),
      category,
      isbn: isbn.trim(),
      publishedYear: Number(publishedYear),
      rating: rating === '' ? null : Number(rating),
      description: description.trim(),
      coverImage: coverImage.trim(),
      available: book?.available ?? true
    }

    if (book) {
      updateBook({
        ...bookData,
        id: book.id
      })
    } else {
      addBook(bookData)
    }

    navigate('/manage')
  }

  return (
    <form
      className="book-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="form-grid">

        {/* Book Title */}
        <div className="form-group">
          <label htmlFor="title">Book Title *</label>

          <input
            id="title"
            type="text"
            placeholder="Enter book title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
            aria-invalid={Boolean(errors.title)}
          />

          {errors.title && (
            <span className="form-error" role="alert">
              {errors.title}
            </span>
          )}
        </div>

        {/* Author */}
        <div className="form-group">
          <label htmlFor="author">Author *</label>

          <input
            id="author"
            type="text"
            placeholder="Enter author name"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            required
            aria-invalid={Boolean(errors.author)}
          />

          {errors.author && (
            <span className="form-error" role="alert">
              {errors.author}
            </span>
          )}
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="category">Category *</label>

          <select
            id="category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
            aria-invalid={Boolean(errors.category)}
          >
            <option value="">Select Category</option>
            <option value="Mystery">Mystery</option>
            <option value="Detective">Detective</option>
            <option value="Historical Fiction">
              Historical Fiction
            </option>
            <option value="Science Fiction">
              Science Fiction
            </option>
            <option value="Romance">Romance</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Adventure">Adventure</option>
            <option value="Horror">Horror</option>
            <option value="Thriller">Thriller</option>
            <option value="Biography">Biography</option>
            <option value="Other">Other</option>
          </select>

          {errors.category && (
            <span className="form-error" role="alert">
              {errors.category}
            </span>
          )}
        </div>

        {/* ISBN */}
        <div className="form-group">
          <label htmlFor="isbn">ISBN *</label>

          <input
            id="isbn"
            type="text"
            inputMode="numeric"
            placeholder="Enter 13-digit ISBN"
            value={isbn}
            onChange={(event) => setIsbn(event.target.value)}
            required
            aria-invalid={Boolean(errors.isbn)}
          />

          {errors.isbn && (
            <span className="form-error" role="alert">
              {errors.isbn}
            </span>
          )}
        </div>

        {/* Published Year */}
        <div className="form-group">
          <label htmlFor="publishedYear">
            Published Year *
          </label>

          <input
            id="publishedYear"
            type="number"
            placeholder="Enter published year"
            value={publishedYear}
            onChange={(event) =>
              setPublishedYear(event.target.value)
            }
            required
            aria-invalid={Boolean(errors.publishedYear)}
          />

          {errors.publishedYear && (
            <span className="form-error" role="alert">
              {errors.publishedYear}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="form-group">
          <label htmlFor="rating">Rating (0–5)</label>

          <input
            id="rating"
            type="number"
            min="0"
            max="5"
            step="0.01"
            placeholder="Example: 4.50"
            value={rating}
            onChange={(event) => setRating(event.target.value)}
            aria-invalid={Boolean(errors.rating)}
          />

          {errors.rating && (
            <span className="form-error" role="alert">
              {errors.rating}
            </span>
          )}
        </div>

        {/* Cover Image */}
        <div className="form-group full-width">
          <label htmlFor="coverImage">Cover Image Path</label>

          <input
            id="coverImage"
            type="text"
            placeholder="images/my-book.jpg"
            value={coverImage}
            onChange={(event) =>
              setCoverImage(event.target.value)
            }
            aria-invalid={Boolean(errors.coverImage)}
          />

          <small>
            Use an existing image inside public/images.
            Leave blank to use a placeholder.
          </small>

          {errors.coverImage && (
            <span className="form-error" role="alert">
              {errors.coverImage}
            </span>
          )}
        </div>

        {/* Description */}
        <div className="form-group full-width">
          <label htmlFor="description">Description *</label>

          <textarea
            id="description"
            rows={5}
            placeholder="Enter book description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            required
            aria-invalid={Boolean(errors.description)}
          />

          {errors.description && (
            <span className="form-error" role="alert">
              {errors.description}
            </span>
          )}
        </div>

      </div>

      {/* Form Buttons */}
      <div className="form-actions">

        <button
          type="button"
          className="cancel-button"
          onClick={() => navigate('/manage')}
        >
          <X size={18} />
          Cancel
        </button>

        <button
          type="submit"
          className="save-button"
        >
          <Save size={18} />
          {isEditing ? 'Update Book' : 'Save Book'}
        </button>

      </div>
    </form>
  )
}

export default BookForm