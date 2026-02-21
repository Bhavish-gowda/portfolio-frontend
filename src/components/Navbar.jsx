import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex justify-between items-center border-b border-gray-800">
      
      <Link to="/" className="text-2xl font-bold hover:text-blue-500 transition">
        Bhavish
      </Link>

      <ul className="flex gap-6">
        <li>
          <Link to="/" className="hover:text-blue-500 transition">Home</Link>
        </li>
        <li>
          <Link to="/about" className="hover:text-blue-500 transition">About</Link>
        </li>
        <li>
          <Link to="/projects" className="hover:text-blue-500 transition">Projects</Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-blue-500 transition">Contact</Link>
        </li>
      </ul>

    </nav>
  )
}

export default Navbar