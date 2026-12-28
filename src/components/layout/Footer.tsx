import '../../styles/Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} Libora. All rights reserved.
      </p>

      <p>
        Designed & Developed by <span>Janin Bandara</span>
      </p>
    </footer>
  )
}

export default Footer