import { NavLink } from "react-router-dom";

const Header = () => {
    return(
        <nav>
            <NavLink to="/" className={({isActive}) => isActive ? "active" : ""}>Home</NavLink>
            <NavLink to="/recipes" className={({isActive}) => isActive ? "active" : ""}>Recipes</NavLink>
            <NavLink to="/favorites" className={({isActive}) => isActive ? "active" : ""}>Favorites</NavLink>
        </nav>
    )
}

export default Header;