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

})