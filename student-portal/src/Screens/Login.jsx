import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";

const Login = ({ switchToRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  // 🔥 reset on mount
  useEffect(() => {
    setEmail("");
    setPassword("");
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (
      savedUser &&
      savedUser.email === email &&
      savedUser.password === password
    ) {
      localStorage.setItem("isAuth", "true");
      navigate("/main");
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2 className="text-2xl font-bold mb-2">Sign in</h2>
       <p className="text-gray-400 text-sm mb-6">
         Enter your credentials to access your placement dashboard
        </p>
      <input
        value={email}
        type="email"
        placeholder="Email"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        value={password}
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-3 rounded"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="bg-orange-500 text-white w-full py-2 rounded">
        Login
      </button>

      <p className="text-sm mt-4 text-center">
        Don't have an account?{" "}
        <span onClick={switchToRegister} className="text-orange-500 cursor-pointer">
          Register
        </span>
      </p>
    </form>
  );
};

export default Login;