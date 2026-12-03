import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Members() {
  const [members, setMembers] = useState([]);

  // Get registered members from localStorage
  useEffect(() => {
    const savedUsers = JSON.parse(localStorage.getItem("scenicUsers") || "[]");

    setMembers(savedUsers);
  }, []);

  return (
    <section
      id="members"
      className="min-h-screen scroll-mt-16 bg-[#101820] text-white"
    >
      <div className="px-5 pt-24 pb-16">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Members</h1>

          <p className="text-gray-400 text-base sm:text-lg">
            Meet the people exploring the world with Scenic. Join our community
            and share your own journey.
          </p>
        </div>

        {/* Member Cards */}
        <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {members.length > 0 ? (
            members.map((member) => (
              <div
                key={member.id}
                className="flex items-center gap-4
                bg-[#192630] border border-white/10
                rounded-2xl p-5
                hover:border-[#9CC9C0]/60
                transition duration-300"
              >
                {/* Profile Initial */}
                <div
                  className="w-14 h-14 shrink-0 rounded-full
                  bg-[#286B70] flex items-center justify-center
                  text-2xl font-bold text-white"
                >
                  {member.fullName
                    ? member.fullName.charAt(0).toUpperCase()
                    : "U"}
                </div>

                {/* Member Information */}
                <div className="min-w-0">
                  <h2 className="text-lg font-bold truncate">
                    {member.fullName}
                  </h2>

                  <p className="text-sm text-[#9CC9C0] font-semibold">
                    {member.scenes || 0}{" "}
                    {(member.scenes || 0) === 1 ? "scene" : "scenes"}
                  </p>

                  <span
                    className="inline-block mt-2
                    px-3 py-1 rounded-full
                    bg-[#286B70]/20 text-[#9CC9C0]
                    text-xs font-semibold"
                  >
                    Scenic Member
                  </span>
                </div>
              </div>
            ))
          ) : (
            /* Empty State */
            <div className="col-span-full text-center py-12">
              <h2 className="text-xl font-semibold mb-2">No Members Yet</h2>

              <p className="text-gray-400 mb-5">
                Be the first to join the Scenic community!
              </p>

              <Link
                to="/register"
                className="inline-block bg-[#286B70]
                text-white px-6 py-3 rounded-lg
                hover:bg-[#183B4E] transition"
              >
                Join Scenic
              </Link>
            </div>
          )}
        </div>

        {/* Total Members */}
        {members.length > 0 && (
          <p className="text-center text-gray-400 text-sm mt-8">
            Total Members: {members.length}
          </p>
        )}
      </div>
    </section>
  );
}

export default Members;
