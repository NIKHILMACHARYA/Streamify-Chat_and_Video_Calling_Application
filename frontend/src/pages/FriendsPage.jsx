import { useQuery } from "@tanstack/react-query";
import { getUserFriends } from "../lib/api";
import { Link } from "react-router";
import { MapPinIcon, MessageSquareIcon, SearchIcon, UsersIcon, VideoIcon, ZapIcon } from "lucide-react";
import { getLanguageFlag } from "../components/FriendCard";
import { capitialize } from "../lib/utils";
import { useState } from "react";

// Deterministic gradient per friend id
const CARD_GRADIENTS = [
  "from-violet-500 to-indigo-500",
  "from-pink-500 to-rose-500",
  "from-cyan-500 to-blue-500",
  "from-emerald-500 to-teal-500",
  "from-orange-500 to-amber-500",
  "from-fuchsia-500 to-purple-500",
];

const getGradient = (id) =>
  CARD_GRADIENTS[(parseInt(id?.slice(-2) || "0", 16) % CARD_GRADIENTS.length)];

const FriendsPage = () => {
  const [search, setSearch] = useState("");

  const { data: friends = [], isLoading } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const filtered = friends.filter((f) =>
    f.fullName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      {/* ── Hero Banner ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-base-200 to-secondary/20 border-b border-base-300 px-6 py-10">
        {/* Decorative blobs */}
        <div className="absolute -top-16 -left-16 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative container mx-auto max-w-5xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                My Friends
              </h1>
              <p className="text-base-content/60 mt-1 text-sm">
                {isLoading
                  ? "Loading your connections…"
                  : `${friends.length} language partner${friends.length !== 1 ? "s" : ""} connected`}
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-base-content/40" />
              <input
                type="text"
                placeholder="Search friends…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input input-bordered w-full pl-9 bg-base-100/70 backdrop-blur-sm focus:bg-base-100 transition-colors"
              />
            </div>
          </div>

          {/* Stats row */}
          {!isLoading && friends.length > 0 && (
            <div className="flex gap-4 mt-6 flex-wrap">
              <div className="stat bg-base-100/60 backdrop-blur-sm rounded-2xl p-3 px-5 border border-base-300 flex-1 min-w-[120px]">
                <div className="stat-title text-xs">Total Friends</div>
                <div className="stat-value text-2xl text-primary">{friends.length}</div>
              </div>
              <div className="stat bg-base-100/60 backdrop-blur-sm rounded-2xl p-3 px-5 border border-base-300 flex-1 min-w-[120px]">
                <div className="stat-title text-xs">Online Now</div>
                <div className="stat-value text-2xl text-success">{friends.length}</div>
              </div>
              <div className="stat bg-base-100/60 backdrop-blur-sm rounded-2xl p-3 px-5 border border-base-300 flex-1 min-w-[120px]">
                <div className="stat-title text-xs">Languages</div>
                <div className="stat-value text-2xl text-secondary">
                  {new Set(friends.map((f) => f.nativeLanguage)).size}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 py-8">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <span className="loading loading-spinner loading-lg text-primary" />
            <p className="text-base-content/50 text-sm animate-pulse">Finding your people…</p>
          </div>
        ) : friends.length === 0 ? (
          /* ── Empty State ── */
          <div className="flex flex-col items-center justify-center py-24 text-center gap-5">
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <UsersIcon className="size-14 text-primary/40" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-9 h-9 rounded-full bg-base-300 flex items-center justify-center">
                <ZapIcon className="size-5 text-warning" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold mb-2">No connections yet</h2>
              <p className="text-base-content/50 max-w-sm">
                Discover language learners from around the world and start building your community.
              </p>
            </div>
            <Link to="/" className="btn btn-primary gap-2 rounded-full px-8">
              <UsersIcon className="size-4" />
              Find Language Partners
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <SearchIcon className="size-12 mx-auto mb-3 text-base-content/20" />
            <p className="text-base-content/50">No friends match "{search}"</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((friend) => (
              <div
                key={friend._id}
                className="group card bg-base-100 border border-base-300 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                {/* Gradient banner */}
                <div className={`h-20 bg-gradient-to-r ${getGradient(friend._id)} relative`}>
                  <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "30px 30px" }}
                  />
                  {/* Online badge */}
                  <span className="absolute top-3 right-3 flex items-center gap-1 bg-black/30 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse inline-block" />
                    Online
                  </span>
                </div>

                {/* Avatar overlapping banner */}
                <div className="px-5 pb-5 -mt-9">
                  <div className="relative inline-block mb-3">
                    <div className="avatar">
                      <div className="w-16 h-16 rounded-full ring-4 ring-base-100 shadow-lg">
                        <img
                          src={friend.profilePic}
                          alt={friend.fullName}
                          onError={(e) => {
                            e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(friend.fullName)}&background=random`;
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Name & location */}
                  <h3 className="font-bold text-lg leading-tight">{friend.fullName}</h3>
                  {friend.location && (
                    <p className="text-xs text-base-content/50 flex items-center gap-1 mt-0.5">
                      <MapPinIcon className="size-3" />
                      {friend.location}
                    </p>
                  )}

                  {/* Language badges */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    <span className="badge badge-secondary badge-sm gap-1 py-2.5 px-2 rounded-full">
                      {getLanguageFlag(friend.nativeLanguage)}
                      {capitialize(friend.nativeLanguage)}
                    </span>
                    <span className="badge badge-outline badge-sm gap-1 py-2.5 px-2 rounded-full">
                      {getLanguageFlag(friend.learningLanguage)}
                      {capitialize(friend.learningLanguage)}
                    </span>
                  </div>

                  {/* Bio */}
                  {friend.bio && (
                    <p className="text-sm text-base-content/55 mt-3 line-clamp-2 leading-relaxed">
                      {friend.bio}
                    </p>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-2 mt-4">
                    <Link
                      to={`/chat/${friend._id}`}
                      className="btn btn-primary btn-sm flex-1 gap-1.5 rounded-full"
                    >
                      <MessageSquareIcon className="size-3.5" />
                      Message
                    </Link>
                    <Link
                      to={`/call/${friend._id}`}
                      className="btn btn-outline btn-sm px-3 rounded-full hover:bg-primary hover:border-primary hover:text-primary-content transition-colors"
                      title="Video Call"
                    >
                      <VideoIcon className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;
