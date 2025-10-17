import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./Navbar.css";

export default function Navbar() {
  const tl = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ paused: true });

      tl.current.to("#mobileMenu", {
        right: 0,
        duration: 0.8,
        // ease: "power3.out",
      });

      // tl.current.from("#mobileMenu li", {
      //   x: 150,
      //   duration: 0.5,
      //   opacity: 0,
      //   stagger: 0.2,
      // });

      tl.current.from("#closeIcon", {
        opacity: 0,
        // duration: 0.5,
      });
    });

    return () => ctx.revert();
  }, []);

  const openMenu = () => tl.current.play();
  const closeMenu = () => tl.current.reverse();

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center relative">
      {/* Brand */}
      <h1 className="text-2xl font-bold">
        <Link to="/">MyWebsite</Link>
      </h1>

      {/* Desktop Links */}
      <ul className="hidden md:flex space-x-6 items-center">
        <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>

        <li className="relative services">
          <button>Services ▾</button>
          <ul className="absolute bg-gray-800 rounded-lg shadow-md mt-[2px] w-48 z-30 dropdown">
            <li><Link to="/ai" className="block px-4 py-2 hover:bg-gray-700">AI</Link></li>
            <li><Link to="/currency-exchange" className="block px-4 py-2 hover:bg-gray-700">Currency Exchange</Link></li>
            <li><Link to="/tax-calculator" className="block px-4 py-2 hover:bg-gray-700">Tax Calculator</Link></li>
            <li><Link to="/fd-calculator" className="block px-4 py-2 hover:bg-gray-700">FD Calculator</Link></li>
            {/* <li><Link to="/event-calendar" className="block px-4 py-2 hover:bg-gray-700">Event Calendar</Link></li> */}
            <li><Link to="/retirement-planner" className="block px-4 py-2 hover:bg-gray-700">Retirement Planner</Link></li>
          </ul>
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

      {/* Mobile Menu Icon */}
      <i
        className="ri-menu-line text-3xl font-bold md:hidden cursor-pointer"
        onClick={openMenu}
      ></i>

      {/* Full Mobile Menu */}
      <div
        id="mobileMenu"
        className="fixed top-0 right-[-100%] h-full w-[70%] bg-white/10 backdrop-blur-lg text-black flex flex-col gap-6 p-10 transition-all z-50 md:hidden"
      >
        <i
          id="closeIcon"
          className="ri-close-line absolute top-6 right-6 bg-white text-black rounded-[50%] text-xl p-1 cursor-pointer"
          onClick={closeMenu}
        ></i>

        <li><Link to="/" className="text-3xl font-semibold hover:text-yellow-500 list-none">Home</Link></li>
        <li className="text-3xl font-semibold hover:text-yellow-500 list-none"><Link to="/about">About</Link></li>
         <li className="relative">
          <li className="text-3xl font-semibold hover:text-yellow-500 list-none">Services</li>
          <ul className="transition-all rounded-lg shadow-md mt-[2px] w-48 z-30">
            <li><Link to="/ai" className="block px-4 py-2 hover:bg-white/20 ">AI</Link></li>
            <li><Link to="/currency-exchange" className="block px-4 py-2 hover:bg-white/20 ">Currency Exchange</Link></li>
            <li><Link to="/tax-calculator" className="block px-4 py-2 hover:bg-white/20 ">Tax Calculator</Link></li>
            <li><Link to="/fd-calculator" className="block px-4 py-2 hover:bg-white/20 ">FD Calculator</Link></li>
            {/* <li><Link to="/event-calendar" className="block px-4 py-2 hover:bg-white/20 ">Event Calendar</Link></li> */}
            <li><Link to="/retirement-planner" className="block px-4 py-2 hover:bg-white/20">Retirement Planner</Link></li>
          </ul>
        </li>
        
        <li className="text-3xl font-semibold hover:text-yellow-500 list-none"><Link to="/contact">Contact</Link></li>
        <li className="text-3xl font-semibold hover:text-yellow-500 list-none"><Link to="/login">Login</Link></li>
      </div>
    </nav>
  );
}
