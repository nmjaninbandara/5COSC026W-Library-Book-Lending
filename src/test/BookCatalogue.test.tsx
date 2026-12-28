import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import BookCatalogue from '../pages/BookCatalogue'
import type { Book } from '../types/Book'

// Sample book records
const sampleBooks: Book[] = [
  {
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
  },
  {
    id: 2,
    title: 'Death on the Nile',
    author: 'Agatha Christie',
    category: 'Detective',
    isbn: '9780008256074',
    publishedYear: 1937,
    rating: 4.12,
    description: 'A murder mystery on the Nile.',
    coverImage: 'images/death-on-the-nile.jpg',
    available: false
  },
  {
    id: 3,
    title: 'The Martian',
    author: 'Andy Weir',
    category: 'Science Fiction',
    isbn: '9780553418026',
    publishedYear: 2011,
    rating: 4.42,
    description: 'An astronaut survives on Mars.',
    coverImage: 'images/the-martian.jpg',
    available: true
  }
]

// Mock library context
vi.mock('../hooks/useLibrary', () => ({
  default: () => ({
    books: sampleBooks,
    loading: false,
    error: ''
  })
}))

describe('BookCatalogue Component', () => {

  // Test 5 - Search functionality

  it('displays matching books when searching', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <BookCatalogue />
      </MemoryRouter>
    )

    const searchInput = screen.getByRole('searchbox', {
      name: /search books by title or author/i
    })

    await user.type(searchInput, 'Martian')

    expect(
      screen.getByText('The Martian')
    ).toBeInTheDocument()

    expect(
      screen.queryByText('Death on the Nile')
    ).not.toBeInTheDocument()

    expect(
      screen.queryByText('The Tokyo Zodiac Murders')
    ).not.toBeInTheDocument()
  })

  // Test 6 - Category filtering

  it('filters books by selected category', async () => {
    const user = userEvent.setup()

    render(
      <MemoryRouter>
        <BookCatalogue />
      </MemoryRouter>
    )

    const categoryFilter = screen.getByRole('combobox', {
      name: /filter by category/i
    })

    await user.selectOptions(categoryFilter, 'Mystery')

    expect(
      screen.getByText('The Tokyo Zodiac Murders')
    ).toBeInTheDocument()

    expect(
      screen.queryByText('Death on the Nile')
    ).not.toBeInTheDocument()

    expect(
      screen.queryByText('The Martian')
    ).not.toBeInTheDocument()
  })

})