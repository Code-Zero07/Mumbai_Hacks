
import { Link } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css"

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center z-29">
      <h1 className="text-2xl font-bold">
        <Link to="/">MyWebsite</Link>
      </h1>

      <ul className="flex space-x-6 items-center relative">
        <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>

        <li
          className="relative services"
        //   onMouseEnter={() => setOpen(true)}
        //   onMouseLeave={() => setOpen(false)}
        >
          <button>Services ▾</button>
          {/* {open && ( */}
            <ul className="absolute bg-gray-800 rounded-lg shadow-md mt-[2px] w-48 z-30 dropdown">
              <li><Link to="/ai" className="block px-4 py-2 hover:bg-gray-700">AI</Link></li>
              <li><Link to="/currency-exchange" className="block px-4 py-2 hover:bg-gray-700">Currency Exchange</Link></li>
              <li><Link to="/tax-calculator" className="block px-4 py-2 hover:bg-gray-700">Tax Calculator</Link></li>
              <li><Link to="/fd-calculator" className="block px-4 py-2 hover:bg-gray-700">FD Calculator</Link></li>
              <li><Link to="/event-calendar" className="block px-4 py-2 hover:bg-gray-700">Event Calendar</Link></li>
              <li><Link to="/retirement-planner" className="block px-4 py-2 hover:bg-gray-700">Retirement Planner</Link></li>
            </ul>
          {/* )} */}
        </li>

        <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
        <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
        <li>
          <Link
            to="/login"
            className="bg-yellow-500 text-black px-4 py-2 rounded-md hover:bg-yellow-400"
          >
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
}