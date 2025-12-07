import { NavLink } from "react-router-dom";
import logo from "../../assets/logoNAV.svg"

export default function Navbar() {
  return (
    <>
    
      {/* FULL-WIDTH NAVBAR */}
      <header className="w-full bg-white shadow-sm">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
          {/* LOGO */}
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Admere"
              className="h-8 w-auto"
            />
          </div>

          {/* NAV LINKS */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-purple-600" : "hover:text-purple-600"
              }
            >
              Home
            </NavLink>
            <NavLink to="/about" className="hover:text-purple-600">
              About
            </NavLink>
            <NavLink to="/contests" className="hover:text-purple-600">
              Contests
            </NavLink>
          </div>

          {/* LOGIN BUTTON */}
          <button className="rounded-full bg-gradient-to-r from-orange-400 to-orange-500 px-5 py-2 text-sm font-medium text-white">
            Log In
          </button>
        </nav>
      </header>
    </>
  );
}
