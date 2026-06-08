import { Link } from "react-router-dom";

function Navbar() {

  return (

    <nav className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md flex justify-between items-center px-10 py-6">

      <h1 className="text-3xl font-bold text-blue-400">
        InterviewAI
      </h1>

      <div className="flex gap-6 text-lg">

        <Link
          to="/"
          className="hover:text-blue-400 transition"
        >
          Home
        </Link>

        <Link
          to="/upload"
          className="hover:text-blue-400 transition"
        >
          Upload
        </Link>

        <Link
          to="/interview"
          className="hover:text-blue-400 transition"
        >
          Interview
        </Link>

        <Link
          to="/dashboard"
          className="hover:text-blue-400 transition"
        >
          Dashboard
        </Link>

      </div>

    </nav>

  );

}

export default Navbar;