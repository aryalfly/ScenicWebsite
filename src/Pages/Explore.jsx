import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import everest from "../assets/everest.jfif";
import machha from "../assets/machha.jfif";
import morning from "../assets/morning.jpg";

const demoScenes = [
  {
    id: "demo-1",
    image: everest,
    title: "The Himalayan Giant",
    location: "Everest, Nepal",
    member: "Aroha",
    initial: "A",
    isDemo: true,
  },
  {
    id: "demo-2",
    image: machha,
    title: "Golden Mountain",
    location: "Machhapuchhre, Nepal",
    member: "Daniel",
    initial: "D",
    isDemo: true,
  },
  {
    id: "demo-3",
    image: morning,
    title: "Winter Silence",
    location: "Himalayas, Nepal",
    member: "Daniel",
    initial: "D",
    isDemo: true,
  },
];

function Explore() {
  const [posts, setPosts] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");

  // Load saved posts and logged-in user
  useEffect(() => {
    const savedPosts = JSON.parse(localStorage.getItem("scenicPosts") || "[]");

    const savedUser = JSON.parse(localStorage.getItem("currentUser") || "null");

    setPosts(savedPosts);
    setCurrentUser(savedUser);
  }, []);

  // Select and preview image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select an image file.");
      return;
    }

    if (file.size > 1024 * 1024) {
      setMessage("Please select an image smaller than 1 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setImage(reader.result);
      setMessage("");
    };

    reader.readAsDataURL(file);
  };

  // Share a new scene
  const handleShare = (e) => {
    e.preventDefault();

    if (!currentUser) {
      setMessage("Please log in before sharing a scene.");
      return;
    }

    if (!image) {
      setMessage("Please select a photo.");
      return;
    }

    const newPost = {
      id: Date.now(),
      title: title.trim(),
      location: location.trim(),
      image,
      member: currentUser.fullName,
      userId: currentUser.id,
      createdAt: new Date().toISOString(),
    };

    // Save post
    const updatedPosts = [newPost, ...posts];

    localStorage.setItem("scenicPosts", JSON.stringify(updatedPosts));

    setPosts(updatedPosts);

    // Update member's scene count
    const users = JSON.parse(localStorage.getItem("scenicUsers") || "[]");

    const updatedUsers = users.map((user) =>
      user.id === currentUser.id
        ? { ...user, scenes: (user.scenes || 0) + 1 }
        : user,
    );

    localStorage.setItem("scenicUsers", JSON.stringify(updatedUsers));

    const updatedCurrentUser = {
      ...currentUser,
      scenes: (currentUser.scenes || 0) + 1,
    };

    localStorage.setItem("currentUser", JSON.stringify(updatedCurrentUser));

    setCurrentUser(updatedCurrentUser);

    // Clear form
    setTitle("");
    setLocation("");
    setImage("");
    setMessage("Your scene was shared successfully!");
  };

  const allScenes = [
    ...posts.map((post) => ({ ...post, isDemo: false })),
    ...demoScenes,
  ];

  return (
    <section
      id="explore"
      className="min-h-screen scroll-mt-16 bg-[#101012] text-white"
    >
      <div className="px-5 pt-24 pb-16">
        {/* Heading */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Explore scenes
          </h1>

          <p className="text-gray-400 text-sm">
            The newest places members have shared.
          </p>

          <p className="text-gray-400 text-xs sm:text-sm mt-3">
            Discover beautiful destinations and get inspired by the journeys
            shared by the Scenic community.
          </p>
        </div>

        {/* Upload Section */}
        <section
          className="max-w-2xl mx-auto mb-12
          bg-[#19171B] border border-white/10
          rounded-xl p-5 sm:p-6"
        >
          <h2 className="text-xl font-bold mb-2">Share your scene</h2>

          <p className="text-gray-400 text-sm mb-5">
            Share a beautiful moment from your journey.
          </p>

          {currentUser ? (
            <form onSubmit={handleShare} className="space-y-4">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Scene title"
                required
                className="w-full bg-[#101012] border border-white/10
                rounded-lg px-4 py-3 outline-none
                focus:border-[#42B995]"
              />

              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Location (e.g. Pokhara, Nepal)"
                required
                className="w-full bg-[#101012] border border-white/10
                rounded-lg px-4 py-3 outline-none
                focus:border-[#42B995]"
              />

              <label
                className="block cursor-pointer
                border border-dashed border-white/20
                rounded-lg p-5 text-center
                hover:border-[#42B995] transition"
              >
                <span className="text-[#42B995] font-semibold">
                  Choose a photo
                </span>

                <p className="text-xs text-gray-500 mt-1">
                  JPG, PNG or other image formats · Maximum 1 MB
                </p>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {image && (
                <img
                  src={image}
                  alt="Selected scene preview"
                  className="w-full h-52 object-cover rounded-lg"
                />
              )}

              {message && <p className="text-sm text-[#42B995]">{message}</p>}

              <button
                type="submit"
                className="w-full bg-[#286B70] hover:bg-[#183B4E]
                text-white font-semibold py-3 rounded-lg
                transition duration-300"
              >
                Share Scene
              </button>
            </form>
          ) : (
            <div className="text-center py-5">
              <p className="text-gray-400 mb-4">
                Log in to share your travel photos with the community.
              </p>

              <Link
                to="/login"
                className="inline-block bg-[#286B70]
                px-6 py-3 rounded-lg font-semibold
                hover:bg-[#183B4E] transition"
              >
                Log In to Share
              </Link>
            </div>
          )}
        </section>

        {/* Scene Cards */}
        <div
          className="max-w-5xl mx-auto grid
          grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {allScenes.map((scene) => (
            <article
              key={scene.id}
              className="overflow-hidden rounded-xl
              border border-white/10 bg-[#19171B]
              hover:border-[#42B995] transition duration-300"
            >
              <img
                src={scene.image}
                alt={scene.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h2 className="font-bold text-base mb-1">{scene.title}</h2>

                <p className="text-[#42B995] text-xs mb-3">{scene.location}</p>

                <span
                  className="inline-block rounded-full
                  bg-[#303036] px-3 py-1 text-[11px]
                  font-semibold text-gray-200"
                >
                  {scene.isDemo ? "Demo scene" : "Community post"}
                </span>

                <div className="flex items-center gap-2 mt-4">
                  <div
                    className="w-6 h-6 rounded-full
                    bg-[#286B70] flex items-center justify-center
                    text-[11px] font-bold"
                  >
                    {scene.member?.charAt(0).toUpperCase() || "U"}
                  </div>

                  <span className="text-xs text-gray-400">{scene.member}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Explore;
