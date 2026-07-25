import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="container h-20 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-indigo-500">
          Northstar Digital
        </h1>

        <nav className="flex items-center gap-8 text-slate-300">
          <a href="#services">Services</a>
          <a href="#why">Why Us</a>
          <a href="#contact">Contact</a>

          <Link
            to="/login"
            className="bg-indigo-600 px-5 py-2 rounded-lg hover:bg-indigo-700"
          >
            Admin Login
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;