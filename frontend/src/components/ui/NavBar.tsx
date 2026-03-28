import { Link } from "react-router-dom";
import { useAuth } from "../../../context/useAuth";
import { useEffect, useRef, useState } from "react";
import { Heart, LogOutIcon } from "lucide-react";

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown if click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
  });

  const roleText =
    user?.role === "admin" ? "A" : user?.role === "buyer" ? "B" : "S";

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">
          Property Listing App
        </h1>

        {/* Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/" className="hover:text-black transition">
            Property
          </Link>

          {user ? (
            <div className="relative ml-6 flex items-center justify-center gap-10">
              <Link to="/favourites" className="hover:text-black transition">
                Favourites
              </Link>
              {/* Avatar */}
              <div
                onClick={() => setIsOpen(!isOpen)}
                className="w-11 h-11 rounded-full bg-black  text-white flex items-center justify-center cursor-pointer shadow-md hover:scale-105 transition"
              >
                <span className="text-lg font-semibold">{roleText}</span>
              </div>

              {/* Dropdown */}
              {isOpen && (
                <div
                  ref={dropdownRef}
                  className="absolute right-0 mt-60 w-56 bg-white rounded-lg shadow-lg border p-4 animate-in fade-in zoom-in-95"
                >
                  {/* User Info */}
                  <div className="border-b pb-3 mb-3">
                    <p className="text-sm font-semibold text-gray-900">
                      {user.fullName} |{" "}
                      <span className="text-xs mt-1 inline-block bg-gray-100 px-2 py-0.5 rounded">
                        {user.role}
                      </span>
                    </p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>

                  {/* Links */}
                  <div className="flex flex-col gap-2 text-sm">
                    <Link
                      to="/favourites"
                      className="hover:bg-gray-100 px-2 py-1 rounded transition flex items-center justify-start gap-2"
                    >
                      <Heart size={18} /> Favourites
                    </Link>

                    <button
                      onClick={logoutUser}
                      className="text-left hover:bg-red-100 cursor-pointer text-red-500 px-2 py-1 rounded transition flex items-center justify-start gap-2"
                    >
                      <LogOutIcon size={18} /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-3 ml-4">
              <Link
                to="/login"
                className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="bg-black text-white px-4 py-1.5 rounded-md hover:bg-gray-800 transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
