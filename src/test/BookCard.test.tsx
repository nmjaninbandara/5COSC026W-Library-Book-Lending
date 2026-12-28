import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import BookCard from '../components/books/BookCard'
import type { Book } from '../types/Book'

const sampleBook: Book = {
  id: 1,
  title: 'The Tokyo Zodiac Murders',
  author: 'Soji Shimada',
  category: 'Mystery',
  isbn: '9781805335153',
  publishedYear: 1981,
  rating: 3.86,
  description: 'A mysterious detective story.',
  coverImage: 'images/the-tokyo-zodiac-murders.jpg',
  available: true
}

describe('BookCard Component', () => {

  // Test 1 - Book title and author

  it('displays the correct book title and author', () => {
    render(
      <MemoryRouter>
        <BookCard book={sampleBook} />
      </MemoryRouter>
    )

    expect(
      screen.getByText('The Tokyo Zodiac Murders')
    ).toBeInTheDocument()

    expect(
      screen.getByText('Soji Shimada')
    ).toBeInTheDocument()
  })

  // Test 2 - Available status

  it('displays Available when the book is available', () => {
    render(
      <MemoryRouter>
        <BookCard book={sampleBook} />
      </MemoryRouter>
    )

    expect(
      screen.getByText('Available')
    ).toBeInTheDocument()
  })

  // Test 3 - On loan status

  it('displays On loan when the book is unavailable', () => {
    const borrowedBook: Book = {
      ...sampleBook,
      available: false
    }

    render(
      <MemoryRouter>
        <BookCard book={borrowedBook} />
      </MemoryRouter>
    )

    expect(
      screen.getByText('On loan')
    ).toBeInTheDocument()
  })

  // Test 4 - Book rating

  it('displays the correct book rating', () => {
    render(
      <MemoryRouter>
        <BookCard book={sampleBook} />
      </MemoryRouter>
    )

    expect(
      screen.getByText('3.86')
    ).toBeInTheDocument()
  })

})