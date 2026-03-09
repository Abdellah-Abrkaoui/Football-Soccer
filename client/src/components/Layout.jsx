import { Link } from 'react-router-dom'
import Navbar from './Navbar'

const Layout = ({ children }) => {
    return (
        <div className="main-layout">
            <Navbar />
            <main className="container app-main">
                {children}
            </main>
            <footer className="footer">
                <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
                    <Link to="/about" className="nav-link">About Us</Link>
                    <Link to="/contact" className="nav-link">Contact Us</Link>
                    <Link to="/privacy" className="nav-link">Privacy Policy</Link>
                    <Link to="/terms" className="nav-link">Terms of Use</Link>
                </div>
                <div>
                    © {new Date().getFullYear()} Koora Live. Powered by SportMonks.
                </div>
            </footer>
        </div>
    )
}

export default Layout
