import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
function Summary() {
  const [summary, setSummary] = useState("");

useEffect(() => {

  const storedSummary =
    localStorage.getItem("resumeSummary");

  if (storedSummary) {
    setSummary(storedSummary);
  }

}, []);
  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white">

      <Navbar />

      <div className="flex justify-center items-center mt-16 px-6">

        <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl w-full max-w-4xl border border-white/10 shadow-2xl">

          <h1 className="text-5xl font-bold text-center mb-8">
            Welcome to AI Interview
          </h1>

          <div className="bg-white/10 p-8 rounded-2xl border border-white/10">

            <h2 className="text-3xl font-bold text-blue-400 mb-4">
              Resume Summary
            </h2>

            <p className="text-lg text-gray-200 leading-9 whitespace-pre-wrap">

  {summary || "No summary available"}

</p>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

            <div className="bg-blue-500/20 p-6 rounded-2xl text-center">

              <h2 className="text-2xl font-bold">
                AI/ML
              </h2>

            </div>

            <div className="bg-green-500/20 p-6 rounded-2xl text-center">

              <h2 className="text-2xl font-bold">
                React.js
              </h2>

            </div>

            <div className="bg-pink-500/20 p-6 rounded-2xl text-center">

              <h2 className="text-2xl font-bold">
                Python
              </h2>

            </div>

          </div>

          <div className="flex justify-center mt-10">

            <Link

              to="/interview"

              className="bg-blue-500 hover:bg-blue-600 px-10 py-4 rounded-2xl text-xl font-semibold transition"

            >
              Start AI Interview
            </Link>

          </div>

        </div>

      </div>

    </div>

  );

}

export default Summary;