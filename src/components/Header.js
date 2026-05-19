import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
    return (
        <div className="header">
            <div className="name">
                <h3>Ana Pilipović</h3>
            </div>

            <h1>Geometry Dash</h1>

            <nav className="links">
                <Link to="/">Home</Link>
                <Link to="/levels">Levels</Link>
                <Link to="/gamemodes">Game Modes</Link>
                <Link to="/secrets">Secrets</Link>
                <Link to="/feedback">Feedback</Link>
            </nav>
        </div>
    );
}

export default Header;