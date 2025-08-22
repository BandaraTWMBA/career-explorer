import React from "react";
import { Link } from "react-router-dom";
import { FiLogIn } from "react-icons/fi"; // optional for login icon

const Header = () => {
    return (
        <header className="bg-white shadow-md">
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                {/* Logo/Brand Name */}
                <Link to="/" className="text-2xl font-bold text-black">
                    CareerExplorer
                </Link>

                {/* Navigation Links */}
                <div className="hidden md:flex space-x-8">
                    <Link
                        to="/"
                        className="text-gray-700 hover:text-black transition duration-300"
                    >
                        Home
                    </Link>
                    <Link
                        to="/career-test"
                        className="text-gray-700 hover:text-black transition duration-300"
                    >
                        Career Test
                    </Link>
                    <Link
                        to="/explore-careers"
                        className="text-gray-700 hover:text-black transition duration-300"
                    >
                        Explore Careers
                    </Link>
                    <Link
                        to="/AddCareer"
                        className="text-gray-700 hover:text-black transition duration-300"
                    >
                        Add Careers
                    </Link>
                    <Link
                        to="/about"
                        className="text-gray-700 hover:text-black transition duration-300"
                    >
                        About
                    </Link>
                </div>

                {/* Login Button */}
                <div className="flex items-center space-x-2">
                    <FiLogIn className="text-black" />
                    <Link
                        to="/login"
                        className="px-4 py-2 text-black border border-black rounded-md hover:bg-gray-100 transition duration-300"
                    >
                        Login
                    </Link>
                </div>
            </nav>
        </header>
    );
};

export default Header;
