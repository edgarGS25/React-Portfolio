import { NavLink } from "react-router-dom"
import "./Header.css"
import { useAPPStore } from "../../stores/store"

export default function Header() {
    const hamburgerMenu = useAPPStore(state => state.hamburgerMenu)
    const setHamburgerMenu = useAPPStore(state => state.setHamburgerMenu)
  return (
    <header>
        <nav>
            <div className="logo">
                
            </div>
            <ul className="navbar-list">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/projects">Projects</NavLink>
                <NavLink to="/about-me">About me</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                <li><span className="modo-oscuro-claro"></span></li>
            </ul>
            <span 
                className="menu-hamburguesa-icon" 
                onClick={setHamburgerMenu}></span>
            {hamburgerMenu?(
                <ul className="menu-hamburguesa">
                    <NavLink to="/" onClick={setHamburgerMenu}>Home</NavLink>
                    <NavLink to="/projects" onClick={setHamburgerMenu}>Projects</NavLink>
                    <NavLink to="/about-me" onClick={setHamburgerMenu}>About me</NavLink>
                    <NavLink to="/contact" onClick={setHamburgerMenu}>Contact</NavLink>
                </ul>
            ) : (
                null
            )}
        </nav>
    </header>
  )
}
