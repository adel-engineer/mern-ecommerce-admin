import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    setIsOpen(false);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-blue-400"
          onClick={closeMenu}
        >
          MyStore
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">

          <Link to="/" className="hover:text-blue-400 transition">
            Home
          </Link>

          <Link to="/products" className="hover:text-blue-400 transition">
            Products
          </Link>

          <Link to="/about" className="hover:text-blue-400 transition">
            About
          </Link>

          <Link to="/contact" className="hover:text-blue-400 transition">
            Contact
          </Link>

          {token && (
            <>
              <Link
                to="/cart"
                className="relative hover:text-blue-400"
              >
                Cart
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              <Link to="/orders" className="hover:text-blue-400">
                Orders
              </Link>
            </>
          )}

          {!token ? (
            <>
              <Link
                to="/login"
                className="bg-blue-600 px-4 py-1 rounded hover:bg-blue-700"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-green-600 px-4 py-1 rounded hover:bg-green-700"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-600 px-4 py-1 rounded hover:bg-red-700"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 px-6 py-4 space-y-4">

          <Link to="/" onClick={closeMenu} className="block">
            Home
          </Link>

          <Link to="/products" onClick={closeMenu} className="block">
            Products
          </Link>

          <Link to="/about" onClick={closeMenu} className="block">
            About
          </Link>

          <Link to="/contact" onClick={closeMenu} className="block">
            Contact
          </Link>

          {token && (
            <>
              <Link
                to="/cart"
                onClick={closeMenu}
                className="block"
              >
                Cart ({cartCount})
              </Link>

              <Link
                to="/orders"
                onClick={closeMenu}
                className="block"
              >
                Orders
              </Link>
            </>
          )}

          {!token ? (
            <>
              <Link
                to="/login"
                onClick={closeMenu}
                className="block bg-blue-600 px-4 py-2 rounded"
              >
                Login
              </Link>

              <Link
                to="/signup"
                onClick={closeMenu}
                className="block bg-green-600 px-4 py-2 rounded"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="block w-full text-left bg-red-600 px-4 py-2 rounded"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;