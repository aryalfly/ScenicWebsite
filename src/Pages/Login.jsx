import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthSidebar from "../Components/AuthSidebar";

export default function Login() {
  // Store input values
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Store error messages
  const [message, setMessage] = useState("");

  // Navigate between pages
  const navigate = useNavigate();

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();

    // 1. Get registered users
    const existingUsers = JSON.parse(
      localStorage.getItem("scenicUsers") || "[]",
    );

    // 2. Find matching account
    const normalizedEmail = email.trim().toLowerCase();

    const foundUser = existingUsers.find(
      (user) => user.email === normalizedEmail && user.password === password,
    );

    // 3. Check account
    if (!foundUser) {
      setMessage("Invalid email or password!");
      return;
    }

    // 4. Save logged-in user (without password)
    const loggedInUser = {
      id: foundUser.id,
      fullName: foundUser.fullName,
      email: foundUser.email,
      scenes: foundUser.scenes || 0,
    };

    localStorage.setItem("currentUser", JSON.stringify(loggedInUser));

    // 5. Go to homepage
    navigate("/");
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7F3]">
      <AuthSidebar />

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden text-2xl font-bold text-[#12372A]">
            SCENIC.
          </Link>

          <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10">
            <h2 className="text-3xl font-bold text-[#12372A] mb-2">
              Welcome Back!
            </h2>

            <p className="text-gray-500 mb-8">
              Sign in to continue your journey with Scenic.
            </p>

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#B7E4A0]"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#B7E4A0]"
                />
              </div>

              {/* Error Message */}
              {message && <p className="text-sm text-red-600">{message}</p>}

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-[#12372A] text-white py-3 rounded-lg font-semibold hover:bg-[#1A4938] transition"
              >
                Sign In
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-7">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="text-[#387A50] font-semibold hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
