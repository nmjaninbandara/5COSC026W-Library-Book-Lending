import { describe, it, expect, vi } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import LibraryProvider from '../store/LibraryProvider'
import useLibrary from '../hooks/useLibrary'

// Mock book service
vi.mock('../services/bookService', () => ({
  getBooks: async () => [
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
    }
  ]
}))

describe('Library Borrowing Functionality', () => {

  // Test 7 - Borrow a book

  it('allows users to borrow an available book', async () => {
    const { result } = renderHook(() => useLibrary(), {
      wrapper: LibraryProvider
    })

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    // Check initial availability
    expect(result.current.books[0].available).toBe(true)

    // Borrow the book
    act(() => {
      result.current.borrowBook(1)
    })

    // Check updated availability
    expect(result.current.books[0].available).toBe(false)

    // Check borrowing record
    expect(result.current.borrowings).toHaveLength(1)

    expect(result.current.borrowings[0].bookId).toBe(1)

    // Check due date
    expect(
      result.current.borrowings[0].dueDate
    ).toBeDefined()
  })

  // Test 8 - Return a book

  it('allows users to return a borrowed book', async () => {
    const { result } = renderHook(() => useLibrary(), {
      wrapper: LibraryProvider
    })

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    // Borrow the book first
    act(() => {
      result.current.borrowBook(1)
    })

    expect(result.current.books[0].available).toBe(false)
    expect(result.current.borrowings).toHaveLength(1)

    // Return the book
    act(() => {
      result.current.returnBook(1)
    })

    // Check availability after returning
    expect(result.current.books[0].available).toBe(true)

    // Check borrowing record removed
    expect(result.current.borrowings).toHaveLength(0)
  })

})