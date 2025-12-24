import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success px-3">
      <Link className="navbar-brand" to="/">
        🌱 GreenGrow Nursery
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <Link className="nav-link" to="/">
              Home
            </Link>
          </li>

          {user?.isAdmin && (
            <li className="nav-item">
              <Link className="nav-link" to="/admin">
                Admin
              </Link>
            </li>
          )}

          {user ? (
            <li className="nav-item">
              <button
                className="btn btn-outline-light ms-2"
                onClick={logout}
              >
                Logout
              </button>
            </li>
          ) : (
            <li className="nav-item">
              <Link className="btn btn-outline-light ms-2" to="/login">
                Login
              </Link>
            </li>
          )}
        </ul>
      </div>

      {/* Internal CSS for extra spacing */}
      <style>{`
        .nav-link {
          margin-right: 15px;
          font-weight: 500;
        }
        .btn {
          font-weight: 500;
        }
      `}</style>
    </nav>
  );
}
