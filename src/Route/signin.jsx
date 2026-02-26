import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { ref, get } from "firebase/database";
import { database } from "../firebase";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const [activeTab, setActiveTab] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState('email');
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: ''
  });

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const path = activeTab === "provider" ? "providers" : "users";
      const snapshot = await get(ref(database, path));

      if (!snapshot.exists()) {
        alert("No accounts found ❌");
        return;
      }

      const data = snapshot.val();
      let userFound = false;

      Object.values(data).forEach((user) => {
        if (
          user.contact === formData[loginMethod] &&
          user.password === formData.password
        ) {
          userFound = true;
        }
      });

      if (userFound) {
        alert("Login successful ✅");

        // ✅ Save login state
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userRole", activeTab);
        localStorage.setItem("userName", formData[loginMethod]);

        navigate("/home");
      } else {
        alert("Invalid email/phone or password ❌");
      }

    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong ❌");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          <div className="px-8 pt-8 pb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Welcome Back
            </h1>
            <p className="text-gray-500 text-sm">
              Sign in to access your account
            </p>
          </div>

          <div className="px-8 mb-6">
            <div className="bg-blue-50 p-1.5 rounded-2xl flex gap-2">
              <button
                onClick={() => setActiveTab('user')}
                className={`flex-1 py-3 rounded-xl font-medium ${
                  activeTab === 'user'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600'
                }`}
              >
                User
              </button>

              <button
                onClick={() => setActiveTab('provider')}
                className={`flex-1 py-3 rounded-xl font-medium ${
                  activeTab === 'provider'
                    ? 'bg-white text-blue-600 shadow-md'
                    : 'text-gray-600'
                }`}
              >
                Provider
              </button>
            </div>
          </div>

          <div className="px-8 mb-6 flex gap-3">
            <button
              onClick={() => setLoginMethod('email')}
              className={`flex-1 py-2 rounded-xl ${
                loginMethod === 'email'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-50'
              }`}
            >
              Email
            </button>

            <button
              onClick={() => setLoginMethod('phone')}
              className={`flex-1 py-2 rounded-xl ${
                loginMethod === 'phone'
                  ? 'bg-blue-100 text-blue-700'
                  : 'bg-gray-50'
              }`}
            >
              Phone
            </button>
          </div>

          <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-5">

            <input
              type={loginMethod === 'email' ? 'email' : 'tel'}
              name={loginMethod}
              value={formData[loginMethod]}
              onChange={handleInputChange}
              placeholder={loginMethod === 'email' ? 'Email' : 'Phone'}
              className="w-full p-4 border-2 rounded-xl outline-none"
              required
            />

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Password"
                className="w-full p-4 border-2 rounded-xl outline-none"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-500"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Sign In
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
