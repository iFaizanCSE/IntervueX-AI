import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
function Home() {

  const username = localStorage.getItem("username") || "User";
  const navigate = useNavigate();

useEffect(() => {

  const user = localStorage.getItem("username");

  if (!user) {
    navigate("/");
  }

}, [navigate]);
  return (

    <div className="min-h-screen  pt-24 bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white overflow-hidden">

      <Navbar />

      {/* Navbar */}

      <nav className="flex justify-between items-center px-10 py-6">

        <h1 className="text-3xl font-bold text-blue-400">
          IntervueX AI
        </h1>

        <div className="flex gap-4">
          <button
  onClick={() => {
    localStorage.removeItem("username");
    window.location.href = "/";
  }}
  className="bg-red-500 px-5 py-2 rounded-xl hover:bg-red-600 transition"
>
  Logout
</button>
          <Link
            to="/upload"
            className="bg-blue-500 px-5 py-2 rounded-xl hover:bg-blue-600 transition"
          >
            Upload Resume
          </Link>

          <Link
            to="/interview"
            className="bg-green-500 px-5 py-2 rounded-xl hover:bg-green-600 transition"
          >
            Start Interview
          </Link>

        </div>

      </nav>

      {/* Hero Section */}

      <div className="flex flex-col items-center justify-center text-center mt-24 px-6">

        <h2 className="text-2xl text-gray-300 mb-4">
          Hello {username} 👋
        </h2>

        <h1 className="text-6xl font-extrabold leading-tight max-w-5xl">

          Welcome to
          <span className="text-blue-400"> IntervueX AI </span>

        </h1>
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl border border-white/10 shadow-2xl mt-8 w-[400px]">

  <h3 className="text-2xl font-bold text-blue-400 mb-4">
    Candidate Profile
  </h3>

  <p className="text-gray-300">
    Username: {username}
  </p>

  <p className="text-gray-300 mt-2">
    Interviews Taken: 0
  </p>

  <p className="text-green-400 mt-2">
    Status: Ready for Interview
  </p>

</div>
        <p className="text-gray-300 text-xl mt-6 max-w-2xl">

          Practice real interviews using artificial intelligence,
          voice interaction, resume analysis and smart AI feedback.

        </p>

        <div className="flex gap-6 mt-10">

          <Link
            to="/upload"
            className="bg-blue-500 hover:bg-blue-600 px-8 py-4 rounded-2xl text-lg font-semibold transition"
          >
            Upload Resume
          </Link>

          <Link
            to="/interview"
            className="border border-gray-500 px-8 py-4 rounded-2xl hover:bg-gray-800 transition"
          >
            Start AI Interview
          </Link>

        </div>

      </div>

      {/* Features */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 mt-28 pb-20">

        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl">

          <h2 className="text-2xl font-bold mb-4 text-blue-400">
            Resume Analysis
          </h2>

          <p className="text-gray-300">
            Upload your resume and generate AI-powered interview questions.
          </p>

        </div>

        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl">

          <h2 className="text-2xl font-bold mb-4 text-green-400">
            Voice Interview
          </h2>

          <p className="text-gray-300">
            Answer interview questions using typing or voice input.
          </p>

        </div>

        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 shadow-2xl">

          <h2 className="text-2xl font-bold mb-4 text-pink-400">
            AI Evaluation
          </h2>

          <p className="text-gray-300">
            Receive smart AI feedback and interview performance analysis.
          </p>

        </div>

      </div>

    </div>

  );

}

export default Home;