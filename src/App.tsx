import { HashRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'

function App() {
  return (
    <HashRouter>
      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<h1>Dashboard</h1>}
            />

            <Route
              path="/books"
              element={<h1>Book Catalogue</h1>}
            />

            <Route
              path="/borrowings"
              element={<h1>My Borrowings</h1>}
            />

            <Route
              path="/manage"
              element={<h1>Manage Books</h1>}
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