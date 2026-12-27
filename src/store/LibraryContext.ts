import { createContext } from 'react'
import type { Book } from '../types/Book'
import type { Borrowing } from '../types/Borrowing'

export interface LibraryContextType {
  books: Book[]
  borrowings: Borrowing[]
  loading: boolean
  error: string
  borrowBook: (bookId: number) => void
  returnBook: (bookId: number) => void
}

export const LibraryContext = createContext<
  LibraryContextType | undefined
>(undefined)