import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function ResumeUpload() {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleUpload = async () => {

    if (!file) {

      alert("Please upload resume");

      return;

    }

    setLoading(true);

    const formData = new FormData();

    formData.append("resume", file);

    try {

      const response = await axios.post(
  "http://127.0.0.1:5000/upload",
  formData
);

localStorage.setItem(
  "resumeSummary",
  response.data.summary
);

      setLoading(false);

      alert("Resume Uploaded Successfully!");

      navigate("/summary");

    } catch (error) {

      console.log(error);

      setLoading(false);

      alert("Upload Failed");

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 text-white">

      <Navbar />

      <div className="flex justify-center items-center mt-24 px-6">

        <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl w-full max-w-2xl border border-white/10 shadow-2xl">

          <h1 className="text-4xl font-bold text-center mb-8">
            Upload Resume
          </h1>

          <input

            type="file"

            accept=".pdf"

            onChange={(e) => setFile(e.target.files[0])}

            className="w-full bg-white text-black p-4 rounded-2xl"

          />

          <button

            onClick={handleUpload}

            disabled={loading}

            className="w-full mt-6 bg-blue-500 hover:bg-blue-600 py-4 rounded-2xl text-lg font-semibold transition"

          >
            {loading ? "Analyzing Resume..." : "Generate Questions"}
          </button>

          {loading && (

            <div className="mt-8 bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/10 text-center">

              <h2 className="text-2xl font-bold text-blue-400">
                🤖 AI is Reading Your CV...
              </h2>

              <p className="text-gray-300 mt-3">
                Please hold on while IntervueX analyzes your resume and prepares interview questions.
              </p>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default ResumeUpload;