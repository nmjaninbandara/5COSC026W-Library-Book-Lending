import { HashRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import Dashboard from './pages/Dashboard'
import BookCatalogue from './pages/BookCatalogue'
import BookDetails from './pages/BookDetails'
import MyBorrowings from './pages/MyBorrowings'
import ManageBooks from './pages/ManageBooks'
import BookFormPage from './pages/BookFormPage'

function App() {
  return (
    <HashRouter>
      <div className="app-layout">

        <Sidebar />

        <main className="main-content">
          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/books"
              element={<BookCatalogue />}
            />

            <Route
              path="/books/:id"
              element={<BookDetails />}
            />

            <Route
              path="/borrowings"
              element={<MyBorrowings />}
            />

            <Route
              path="/manage"
              element={<ManageBooks />}
            />

            <Route
              path="/manage/add"
              element={<BookFormPage />}
            />

            <Route
              path="/manage/edit/:id"
              element={<BookFormPage />}
            />

            <Route
              path="*"
              element={<h1>404 - Page Not Found</h1>}
            />

          </Routes>
        </main>

      </div>
    </HashRouter>
  )
}

export default App