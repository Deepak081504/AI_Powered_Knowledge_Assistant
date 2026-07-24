import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Bot } from "lucide-react";
import { loginUser } from "../../services/authService";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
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

      const response = await loginUser(form);

      localStorage.setItem(
        "token",
        response.access_token
      );

      alert("Login Successful");

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.detail ||
        "Invalid Email or Password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-900 to-purple-900 relative overflow-hidden">

      <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-[180px] opacity-30 left-10 top-10"></div>

      <div className="absolute w-96 h-96 bg-blue-500 rounded-full blur-[180px] opacity-30 right-10 bottom-10"></div>

      <div className="relative w-full max-w-md">

        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-10">

          <div className="flex justify-center mb-6">

            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center shadow-xl">

              <Bot size={42} className="text-white" />

            </div>

          </div>

          <h1 className="text-4xl font-bold text-center text-white">

            Welcome Back

          </h1>

          <p className="text-center text-gray-300 mt-2 mb-8">

            AI Powered Knowledge Assistant

          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >

            <div>

              <label className="text-gray-300 text-sm">

                Email Address

              </label>

              <div className="mt-2 flex items-center bg-slate-800 rounded-xl px-4">

                <Mail
                  className="text-indigo-400"
                  size={20}
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="flex-1 bg-transparent text-white px-3 py-4 outline-none placeholder:text-gray-500"
                />

              </div>

            </div>

            <div>

              <label className="text-gray-300 text-sm">

                Password

              </label>

              <div className="mt-2 flex items-center bg-slate-800 rounded-xl px-4">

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
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="flex-1 bg-transparent text-white px-3 py-4 outline-none placeholder:text-gray-500"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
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
                ? "Signing In..."
                : "Login"}
            </button>

          </form>

          <p className="text-center text-gray-300 mt-8">

            Don't have an account?

            <Link
              to="/register"
              className="text-indigo-400 ml-2 font-semibold hover:text-indigo-300"
            >
              Register
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}