import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  getOutgoingFriendReqs,
  getRecommendedUsers,
  getUserFriends,
  sendFriendRequest,
} from "../lib/api";

import { Link } from "react-router";
import {
  CheckCircleIcon,
  MapPinIcon,
  MessageSquareIcon,
  UserPlusIcon,
  UsersIcon,
  VideoIcon,
} from "lucide-react";
import { capitialize } from "../lib/utils";
import { getLanguageFlag } from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";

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

const HomePage = () => {
  const queryClient = useQueryClient();
  const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set());

  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: getRecommendedUsers,
  });

  const { data: outgoingFriendReqs } = useQuery({
    queryKey: ["outgoingFriendReqs"],
    queryFn: getOutgoingFriendReqs,
  });

  const { mutate: sendRequestMutation, isPending } = useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["outgoingFriendReqs"] }),
  });

  useEffect(() => {
    const outgoingIds = new Set();
    if (outgoingFriendReqs && outgoingFriendReqs.length > 0) {
      outgoingFriendReqs.forEach((req) => {
        outgoingIds.add(req.recipient._id);
      });
      setOutgoingRequestsIds(outgoingIds);
    }
  }, [outgoingFriendReqs]);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto space-y-10">

        {/* ── Your Friends ── */}
        <section>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Your Friends</h2>
              {!loadingFriends && friends.length > 0 && (
                <p className="text-base-content/50 text-sm mt-0.5">
                  {friends.length} connection{friends.length !== 1 ? "s" : ""}
                </p>
              )}
            </div>
            <Link to="/notifications" className="btn btn-outline btn-sm rounded-full gap-2">
              <UsersIcon className="size-4" />
              Friend Requests
            </Link>
          </div>

          {loadingFriends ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-lg" />
            </div>
          ) : friends.length === 0 ? (
            <NoFriendsFound />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {friends.map((friend) => (
                <div
                  key={friend._id}
                  className="group card bg-base-100 border border-base-300 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Gradient banner */}
                  <div className={`h-20 bg-gradient-to-r ${getGradient(friend._id)} relative`}>
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                        backgroundSize: "30px 30px",
                      }}
                    />
                    <span className="absolute top-3 right-3 flex items-center gap-1 bg-black/30 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse inline-block" />
                      Online
                    </span>
                  </div>

                  <div className="px-4 pb-4 -mt-8">
                    <div className="avatar mb-2">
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

                    <h3 className="font-bold text-base leading-tight">{friend.fullName}</h3>
                    {friend.location && (
                      <p className="text-xs text-base-content/50 flex items-center gap-1 mt-0.5">
                        <MapPinIcon className="size-3" />
                        {friend.location}
                      </p>
                    )}

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="badge badge-secondary badge-sm gap-1 py-2.5 px-2 rounded-full">
                        {getLanguageFlag(friend.nativeLanguage)}
                        {capitialize(friend.nativeLanguage)}
                      </span>
                      <span className="badge badge-outline badge-sm gap-1 py-2.5 px-2 rounded-full">
                        {getLanguageFlag(friend.learningLanguage)}
                        {capitialize(friend.learningLanguage)}
                      </span>
                    </div>

                    {friend.bio && (
                      <p className="text-xs text-base-content/55 mt-2 line-clamp-2 leading-relaxed">
                        {friend.bio}
                      </p>
                    )}

                    <div className="flex gap-2 mt-3">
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
        </section>

        {/* ── Meet New Learners ── */}
        <section>
          <div className="mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Meet New Learners</h2>
            <p className="text-base-content/50 mt-1">
              Discover perfect language exchange partners based on your profile
            </p>
          </div>

          {loadingUsers ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-lg" />
            </div>
          ) : recommendedUsers.length === 0 ? (
            <div className="card bg-base-200 p-6 text-center">
              <h3 className="font-semibold text-lg mb-2">No recommendations available</h3>
              <p className="text-base-content/60">Check back later for new language partners!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {recommendedUsers.map((user) => {
                const hasRequestBeenSent = outgoingRequestsIds.has(user._id);

                return (
                  <div
                    key={user._id}
                    className="group card bg-base-100 border border-base-300 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                  >
                    {/* Gradient banner */}
                    <div className={`h-20 bg-gradient-to-r ${getGradient(user._id)} relative`}>
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                          backgroundSize: "30px 30px",
                        }}
                      />
                    </div>

                    <div className="px-5 pb-5 -mt-8">
                      <div className="avatar mb-2">
                        <div className="w-16 h-16 rounded-full ring-4 ring-base-100 shadow-lg">
                          <img
                            src={user.profilePic}
                            alt={user.fullName}
                            onError={(e) => {
                              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName)}&background=random`;
                            }}
                          />
                        </div>
                      </div>

                      <h3 className="font-bold text-lg leading-tight">{user.fullName}</h3>
                      {user.location && (
                        <p className="text-xs text-base-content/50 flex items-center gap-1 mt-0.5">
                          <MapPinIcon className="size-3" />
                          {user.location}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-1.5 mt-3">
                        <span className="badge badge-secondary badge-sm gap-1 py-2.5 px-2 rounded-full">
                          {getLanguageFlag(user.nativeLanguage)}
                          Native: {capitialize(user.nativeLanguage)}
                        </span>
                        <span className="badge badge-outline badge-sm gap-1 py-2.5 px-2 rounded-full">
                          {getLanguageFlag(user.learningLanguage)}
                          Learning: {capitialize(user.learningLanguage)}
                        </span>
                      </div>

                      {user.bio && (
                        <p className="text-sm text-base-content/60 mt-3 line-clamp-2 leading-relaxed">
                          {user.bio}
                        </p>
                      )}

                      <button
                        className={`btn btn-sm w-full mt-4 rounded-full gap-2 ${
                          hasRequestBeenSent ? "btn-disabled" : "btn-primary"
                        }`}
                        onClick={() => sendRequestMutation(user._id)}
                        disabled={hasRequestBeenSent || isPending}
                      >
                        {hasRequestBeenSent ? (
                          <>
                            <CheckCircleIcon className="size-4" />
                            Request Sent
                          </>
                        ) : (
                          <>
                            <UserPlusIcon className="size-4" />
                            Send Friend Request
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;
