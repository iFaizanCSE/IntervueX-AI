import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";

function Login() {

  const navigate = useNavigate();
  useEffect(() => {

  const user = localStorage.getItem("username");

  if (user) {
    navigate("/home");
  }

}, [navigate]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const handleLogin = async () => {

  if (!username || !password) {
    alert("Please enter username and password");
    return;
  }

  try {

    const response = await fetch(
      "http://127.0.0.1:5000/login",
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

    if (data.success) {

      localStorage.setItem("username", data.username);

      navigate("/home");

    } else {

      alert(data.message);

    }

  } catch (error) {

    alert("Server Error");

  }

};

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-950 flex justify-center items-center">

      <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl border border-white/10 shadow-2xl w-[420px]">

        <h1 className="text-4xl font-bold text-center text-blue-400 mb-2">
          IntervueX AI
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Ace Your Next Interview
        </p>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 rounded-xl bg-gray-800 text-white mb-4 outline-none"
        />

        <input
  type={showPassword ? "text" : "password"}
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full p-3 rounded-xl bg-gray-800 text-white mb-6 outline-none"
/>
<p
  onClick={() => setShowPassword(!showPassword)}
  className="text-blue-400 cursor-pointer mb-4 text-sm"
>
  {showPassword ? "Hide Password" : "Show Password"}
</p>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-xl font-semibold transition"
        >
          Login
        </button>

        <p className="text-center text-gray-300 mt-6">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-400 hover:text-blue-300"
          >
            Sign Up
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;