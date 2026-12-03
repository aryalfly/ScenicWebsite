import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 w-full z-50
      bg-[#12372A]/95 backdrop-blur-md
      border-b border-white/10"
    >
      <div
        className="max-w-7xl mx-auto px-6 h-16
        flex items-center justify-between"
      >
        {/* Logo */}
        <a href="#home" className="text-2xl font-extrabold text-white">
          Scenic<span className="text-[#B7E4A0]">.</span>
        </a>

        {/* Navigation */}
        <div className="flex items-center gap-5 sm:gap-8">
          <a
            href="#home"
            className="text-sm text-white/80
            hover:text-[#B7E4A0] transition"
          >
            Home
          </a>

          <a
            href="#explore"
            className="text-sm text-white/80
            hover:text-[#B7E4A0] transition"
          >
            Explore
          </a>

          <a
            href="#members"
            className="text-sm text-white/80
            hover:text-[#B7E4A0] transition"
          >
            Members
          </a>

          <Link
            to="/login"
            className="bg-[#B7E4A0] text-[#12372A]
            px-5 py-2 rounded-full text-sm font-semibold
            hover:bg-white transition"
          >
            Log In
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
