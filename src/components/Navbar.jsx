import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }) =>
  `px-3 py-2 rounded-lg text-sm font-medium ${
    isActive ? "bg-blue-100 text-blue-700" : "text-gray-600 hover:bg-gray-100"
  }`;

function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const links = (
    <>
      <NavLink to="/search" className={linkClass} onClick={close}>
        Search
      </NavLink>
      <NavLink to="/verify" className={linkClass} onClick={close}>
        Verify
      </NavLink>
      <NavLink to="/reports" className={linkClass} onClick={close}>
        Reports
      </NavLink>
      {user?.role === "admin" && (
        <NavLink to="/review" className={linkClass} onClick={close}>
          Review
        </NavLink>
      )}
      {user ? (
        <button
          onClick={() => {
            close();
            logout();
          }}
          className="px-3 py-2 rounded-lg text-left text-sm font-medium text-gray-600 hover:bg-gray-100"
        >
          Logout ({user.name})
        </button>
      ) : (
        <NavLink to="/login" className={linkClass} onClick={close}>
          Login
        </NavLink>
      )}
    </>
  );

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-3xl px-4">
        <div className="flex items-center justify-between py-3">
          <Link to="/" onClick={close} className="font-bold text-blue-600">
            MedVerify
          </Link>

          <div className="hidden items-center gap-1 md:flex">{links}</div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        {open && <div className="flex flex-col gap-1 pb-3 md:hidden">{links}</div>}
      </div>
    </nav>
  );
}

export default Navbar;