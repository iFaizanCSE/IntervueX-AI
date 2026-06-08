import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Signup() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

  if (!username || !password) {
    alert("Please fill all fields");
    return;
  }

  try {

    const response = await fetch(
      "http://127.0.0.1:5000/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      }
    );

    const data = await response.json();

    alert(data.message);

    if (data.success) {
      navigate("/");
    }

  } catch (error) {

    alert("Server Error");

  }

};

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 flex justify-center items-center">

      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl border border-white/10 shadow-2xl w-[420px]">

        <h1 className="text-4xl font-bold text-center text-blue-400 mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Join IntervueX AI
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 rounded-xl bg-gray-800 text-white mb-4 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 rounded-xl bg-gray-800 text-white mb-6 outline-none"
        />

        <button
          onClick={handleSignup}
          className="w-full bg-green-500 hover:bg-green-600 py-3 rounded-xl font-semibold transition"
        >
          Create Account
        </button>

        <p className="text-center text-gray-300 mt-6">
          Already have an account?{" "}
          <Link
            to="/"
            className="text-blue-400 hover:text-blue-300"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Signup;