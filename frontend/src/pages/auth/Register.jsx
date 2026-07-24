import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Bot,
} from "lucide-react";

import { registerUser } from "../../services/authService";

export default function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await registerUser(form);

      alert("Registration Successful");

      navigate("/login");
    } catch (error) {
      alert("Registration Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-900 flex items-center justify-center p-6">

      <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-[180px] opacity-30 left-20 top-20"></div>

      <div className="absolute w-96 h-96 bg-blue-600 rounded-full blur-[180px] opacity-30 right-20 bottom-20"></div>

      <div className="relative w-full max-w-md">

        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-10">

          <div className="flex justify-center mb-6">

            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-5 rounded-full">

              <Bot
                className="text-white"
                size={40}
              />

            </div>

          </div>

          <h1 className="text-4xl font-bold text-white text-center">

            Create Account

          </h1>

          <p className="text-gray-300 text-center mt-2">

            AI Powered Knowledge Assistant

          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-5 mt-8"
          >

            <div>

              <label className="text-gray-300 text-sm">

                Username

              </label>

              <div className="flex items-center bg-slate-800 rounded-xl mt-2 px-4">

                <User
                  className="text-indigo-400"
                  size={20}
                />

                <input
                  type="text"
                  name="username"
                  placeholder="Enter Username"
                  value={form.username}
                  onChange={handleChange}
                  className="bg-transparent flex-1 px-3 py-4 text-white outline-none"
                  required
                />

              </div>

            </div>

            <div>

              <label className="text-gray-300 text-sm">

                Email Address

              </label>

              <div className="flex items-center bg-slate-800 rounded-xl mt-2 px-4">

                <Mail
                  className="text-indigo-400"
                  size={20}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  className="bg-transparent flex-1 px-3 py-4 text-white outline-none"
                  required
                />

              </div>

            </div>

            <div>

              <label className="text-gray-300 text-sm">

                Password

              </label>

              <div className="flex items-center bg-slate-800 rounded-xl mt-2 px-4">

                <Lock
                  className="text-indigo-400"
                  size={20}
                />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  placeholder="Enter Password"
                  value={form.password}
                  onChange={handleChange}
                  className="bg-transparent flex-1 px-3 py-4 text-white outline-none"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff className="text-gray-400" />
                  ) : (
                    <Eye className="text-gray-400" />
                  )}
                </button>

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg hover:scale-105 transition duration-300"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

          </form>

          <p className="text-center text-gray-300 mt-8">

            Already have an account?

            <Link
              to="/login"
              className="text-indigo-400 font-semibold ml-2 hover:text-indigo-300"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}