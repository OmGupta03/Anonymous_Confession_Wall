import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();

  const handleLogout = async () => {
    await logout();
    window.location.reload(); // refresh UI
  };

  return (
    <nav className="sticky top-0 z-50 bg-cream dark:bg-dark-bg border-b border-black/10 dark:border-dark-border backdrop-blur-sm">
      <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link to="/" className="font-heading text-2xl text-ink dark:text-cream tracking-tight">
          Confession <span className="text-accent">Wall</span>
        </Link>

        <div className="flex items-center gap-3">

          <button
            onClick={toggle}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-white dark:bg-dark-card border border-black/10 dark:border-dark-border"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          {user ? (
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-8 h-8 rounded-full border-2 border-blush"
              />
              <span className="text-sm text-muted hidden sm:block">
                {user.name}
              </span>
              <button onClick={handleLogout} className="text-xs text-accent hover:underline">
                Logout
              </button>
            </div>
          ) : (
            <a
              href="http://localhost:5000/api/auth/google"
              className="bg-ink text-cream text-sm px-4 py-2 rounded-full"
            >
              Login with Google
            </a>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
