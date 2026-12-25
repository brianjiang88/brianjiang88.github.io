import { NavLink } from "react-router";
import './Navbar.css';

function Navbar() {
    return (
        <nav className='navbar'>
            <NavLink to="/" className="navbar-logo">
                Brian Jiang
            </NavLink>
            <div className='navbar-links'>
                <NavLink to='/experience'>Experience</NavLink>
                <NavLink to='/notes'>Notes</NavLink>
                <NavLink to='/projects'>Projects</NavLink>
                <NavLink to='/research'>Research</NavLink>
            </div>
        </nav>
    )
}

export default Navbar;
