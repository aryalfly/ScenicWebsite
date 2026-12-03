import { useState } from "react";
import { Link } from "react-router-dom";
import AuthSidebar from "../Components/AuthSidebar";

export default function Register() {
  // Store form information
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");

  // Handle registration

  const handleRegister = (e) => {
    e.preventDefault();

    // 1. Check passwords
    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    // 2. Check password length
    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    // 3. Get existing users from localStorage
    const existingUsers = JSON.parse(
      localStorage.getItem("scenicUsers") || "[]",
    );

    // 4. Check whether email already exists
    const normalizedEmail = email.trim().toLowerCase();

    const userExists = existingUsers.some(
      (user) => user.email === normalizedEmail,
    );

    if (userExists) {
      setMessage("This email is already registered!");
      return;
    }

    // 5. Create new user
    const newUser = {
      id: Date.now(),
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: password,
      scenes: 0,
    };

    // 6. Add new user to existing users
    const updatedUsers = [...existingUsers, newUser];

    // 7. Save users in localStorage
    localStorage.setItem("scenicUsers", JSON.stringify(updatedUsers));

    // 8. Show success message
    setMessage("Account created successfully! You can now sign in.");

    // Clear form
    setFullName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="min-h-screen flex bg-[#F5F7F3]">
      <AuthSidebar />

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden text-2xl font-bold text-[#12372A]">
            SCENIC.
          </Link>

          <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10">
            <h2 className="text-3xl font-bold text-[#12372A] mb-2">
              Create Account
            </h2>

            <p className="text-gray-500 mb-7">
              Join Scenic and start exploring the world.
            </p>

            <form onSubmit={handleRegister} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#B7E4A0]"
                />
              </div>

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
                  placeholder="Create a password"
                  minLength={8}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#B7E4A0]"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium mb-2">
                  Confirm Password
                </label>

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  minLength={8}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#B7E4A0]"
                />
              </div>

              {/* Message */}
              {message && <p className="text-sm text-red-600">{message}</p>}

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-[#12372A] text-white py-3 rounded-lg font-semibold hover:bg-[#1A4938] transition"
              >
                Create Account
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-[#387A50] font-semibold hover:underline"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
