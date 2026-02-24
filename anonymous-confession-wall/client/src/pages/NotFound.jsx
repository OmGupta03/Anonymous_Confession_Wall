import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
    <h1 className="font-heading text-6xl text-ink mb-4">404</h1>
    <p className="text-muted font-body mb-6">This page doesn't exist.</p>
    <Link
      to="/"
      className="bg-ink text-cream text-sm font-body px-6 py-3 rounded-full hover:bg-accent transition"
    >
      Go Home
    </Link>
  </div>
);

export default NotFound;