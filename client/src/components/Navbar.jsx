import { Link } from 'react-router-dom'
import { Trophy, Calendar, Zap } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="logo">
                    <Zap size={24} fill="currentColor" />
                    <span>Koora Live</span>
                </Link>

                <div className="nav-actions">
                    <ThemeToggle />
                </div>
            </div>
        </nav>
    )
}

export default Navbar
