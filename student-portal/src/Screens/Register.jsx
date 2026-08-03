import React, { useState, useEffect } from "react";

const Register = ({ switchToLogin }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    setFormData({ name: "", email: "", password: "" });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(formData));
    alert("Registered Successfully ✅");
    switchToLogin();
  };

  return (
    <form onSubmit={handleRegister}>
     <h2 className="text-2xl font-bold mb-2">Create Account</h2>
       <p className="text-gray-400 text-sm mb-6">
         Create an account to access your personalized placement dashboard
        </p>
      <input
        name="name"
        value={formData.name}
        type="text"
        placeholder="Full Name"
        className="border p-2 w-full mb-3 rounded"
        onChange={handleChange}
      />

      <input
        name="email"
        value={formData.email}
        type="email"
        placeholder="Email"
        className="border p-2 w-full mb-3 rounded"
        onChange={handleChange}
      />

      <input
        name="password"
        value={formData.password}
        type="password"
        placeholder="Password"
        className="border p-2 w-full mb-3 rounded"
        onChange={handleChange}
      />

      <button className="bg-orange-500 text-white w-full py-2 rounded">
        Register
      </button>

      <p className="text-sm mt-4 text-center">
        Already have an account?{" "}
        <span onClick={switchToLogin} className="text-orange-500 cursor-pointer">
          Sign in
        </span>
      </p>
    </form>
  );
};

export default Register;