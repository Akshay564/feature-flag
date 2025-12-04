import { Link, Outlet } from "react-router-dom";
import { useTheme } from "../ThemeContext";
import "./Layout.css";

const Layout = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  return (
    <div className="layout">
      <nav className="nav">
        <Link to="/" className="nav-link">
          Home
        </Link>
        <Link to="/admin" className="nav-link">
          Feature Flags Admin
        </Link>
        <button
          onClick={toggleTheme}
          className="theme-toggle"
          aria-label={
            isDarkMode ? "Switch to light mode" : "Switch to dark mode"
          }
        >
          {isDarkMode ? "🌞" : "🌙"}
        </button>
      </nav>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
