import { useContext } from 'react'
import { LibraryContext } from '../store/LibraryContext'

function useLibrary() {
  const context = useContext(LibraryContext)

  if (context === undefined) {
    throw new Error(
      'useLibrary must be used inside LibraryProvider'
    )
  }

  return context
}

export default useLibrary