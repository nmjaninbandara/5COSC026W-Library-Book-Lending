import { HashRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/common/ProtectedRoute'
import MainLayout from './components/layout/MainLayout'
import Dashboard from './pages/Dashboard'
import BookCatalogue from './pages/BookCatalogue'
import BookDetails from './pages/BookDetails'
import MyBorrowings from './pages/MyBorrowings'
import ManageBooks from './pages/ManageBooks'
import BookFormPage from './pages/BookFormPage'
import Login from './pages/Login'

function App() {
  return (
    <HashRouter>
      <Routes>

        {/* Public Route */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>

          <Route element={<MainLayout />}>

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

          </Route>

        </Route>

      </Routes>
    </HashRouter>
  )
}

export default App