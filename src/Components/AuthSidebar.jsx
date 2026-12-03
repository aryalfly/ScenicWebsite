import { ArrowUpRight } from "lucide-react";

export default function AuthSidebar() {
  return (
    <div
      className="hidden lg:flex flex-col justify-between
      w-[55%] min-h-screen relative overflow-hidden
      bg-[#1E4F5A] text-white px-16 py-14"
    >
      {/* One soft "sunset" shape, nothing else */}
      <div
        className="absolute -bottom-40 -right-40 w-[34rem] h-[34rem]
        rounded-full bg-[#E9A27C]/25 blur-2xl"
      />
      <div
        className="absolute -bottom-24 -right-24 w-[26rem] h-[26rem]
        rounded-full bg-[#E9A27C]/30"
      />

      {/* Logo */}
      <div className="relative z-10">
        <h1 className="text-2xl font-bold tracking-widest">
          SCENIC<span className="text-[#E9A27C]">.</span>
        </h1>
        <p className="text-white/60 text-sm mt-1">Your world, your journey.</p>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-lg">
        <p className="text-[#A9D3CA] text-base mb-5">
          Explore the extraordinary
        </p>

        <h2 className="font-serif text-5xl xl:text-6xl leading-[1.15] mb-6">
          The world is
          <span className="block italic text-[#F6C9AE]">yours to explore.</span>
        </h2>

        <p className="text-white/75 text-lg leading-8 max-w-md">
          Discover breathtaking places, meet new people, and share the beautiful
          moments of your journey.
        </p>

        <div
          className="group inline-flex items-center gap-3 mt-10
          text-white font-medium cursor-pointer"
        >
          <span className="border-b border-white/40 pb-0.5 group-hover:border-white transition-colors">
            Start your adventure
          </span>
          <span
            className="flex items-center justify-center w-9 h-9 rounded-full
            bg-white text-[#1E4F5A]
            transition-transform duration-300 group-hover:translate-x-1"
          >
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex justify-between items-center">
        <p className="text-white/60 text-sm">Discover. Experience. Remember.</p>
        <p className="text-white/40 text-xs">© 2026 Scenic</p>
      </div>
    </div>
  );
}
