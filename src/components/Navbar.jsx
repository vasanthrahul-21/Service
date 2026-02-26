import React, { useState, useEffect } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ variant = 'blue' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn");
    const name = localStorage.getItem("userName");

    if (loginStatus === "true") {
      setIsLoggedIn(true);
      setUserName(name);
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    navigate("/signin");
  };

  return (
    <nav className="bg-blue-600 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* LEFT */}
          <div className="flex items-center space-x-3">
            {!isLoggedIn && (
              <>
                <Link to='/signin'>
                  <button className="px-5 py-2 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition">
                    Sign In
                  </button>
                </Link>

                <Link to='/signup'>
                  <button className="px-5 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition">
                    Sign Up
                  </button>
                </Link>
              </>
            )}

            {isLoggedIn && (
              <>
                <span className="text-white font-medium">
                  👋 {userName}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* CENTER */}
          <div className="hidden md:flex items-center space-x-8 text-white">
            <Link to="/home">Home</Link>
            <a href="#services">Services</a>
            <a href="#providers">Providers</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>

          {/* RIGHT */}
          <div className="flex items-center space-x-3">
            <Link to='/admin'>
              <button className="px-5 py-2 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition">
                Admin
              </button>
            </Link>

            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
