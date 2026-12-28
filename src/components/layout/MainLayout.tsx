import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Footer from './Footer'

function MainLayout() {
  return (
    <div className="app-layout">

      <Sidebar />

      <div className="content-wrapper">

        <main className="main-content">
          <Outlet />
        </main>

        <Footer />

      </div>

    </div>
  )
}

export default MainLayout