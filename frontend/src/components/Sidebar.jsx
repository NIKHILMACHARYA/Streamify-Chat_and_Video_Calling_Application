import { Link, useLocation } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import { BellIcon, HomeIcon, MessageSquareIcon, ShipWheelIcon, UsersIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getUserFriends } from "../lib/api";
import { getLanguageFlag } from "./FriendCard";

const Sidebar = () => {
  const { authUser } = useAuthUser();
  const location = useLocation();
  const currentPath = location.pathname;

  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  return (
    <aside className="w-64 bg-base-200 border-r border-base-300 hidden lg:flex flex-col h-screen sticky top-0">
      <div className="p-5 border-b border-base-300">
        <Link to="/" className="flex items-center gap-2.5">
          <ShipWheelIcon className="size-9 text-primary" />
          <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
            Streamify
          </span>
        </Link>
      </div>

      <nav className="p-4 space-y-1 border-b border-base-300">
        <Link
          to="/"
          className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${
            currentPath === "/" ? "btn-active" : ""
          }`}
        >
          <HomeIcon className="size-5 text-base-content opacity-70" />
          <span>Home</span>
        </Link>

        <Link
          to="/friends"
          className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${
            currentPath === "/friends" ? "btn-active" : ""
          }`}
        >
          <UsersIcon className="size-5 text-base-content opacity-70" />
          <span>Friends</span>
        </Link>

        <Link
          to="/notifications"
          className={`btn btn-ghost justify-start w-full gap-3 px-3 normal-case ${
            currentPath === "/notifications" ? "btn-active" : ""
          }`}
        >
          <BellIcon className="size-5 text-base-content opacity-70" />
          <span>Notifications</span>
        </Link>
      </nav>

      {/* FRIENDS LIST SECTION */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-semibold text-base-content/50 uppercase tracking-wider">
            Friends
          </h3>
          <span className="badge badge-sm badge-primary">{friends.length}</span>
        </div>

        {loadingFriends ? (
          <div className="flex justify-center py-6">
            <span className="loading loading-spinner loading-sm text-primary" />
          </div>
        ) : friends.length === 0 ? (
          <div className="text-center py-6 px-2">
            <UsersIcon className="size-8 mx-auto mb-2 text-base-content/30" />
            <p className="text-xs text-base-content/50">No friends yet.</p>
            <Link to="/friends" className="text-xs text-primary hover:underline mt-1 inline-block">
              Find people to connect
            </Link>
          </div>
        ) : (
          <div className="space-y-2">
            {friends.map((friend) => (
              <div
                key={friend._id}
                className="flex items-center gap-3 p-2 rounded-lg hover:bg-base-300 transition-colors group"
              >
                {/* Avatar with online dot */}
                <div className="relative flex-shrink-0">
                  <div className="avatar">
                    <div className="w-9 rounded-full ring-2 ring-base-300">
                      <img
                        src={friend.profilePic}
                        alt={friend.fullName}
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(friend.fullName)}&background=random`;
                        }}
                      />
                    </div>
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border-2 border-base-200" />
                </div>

                {/* Name + languages */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{friend.fullName}</p>
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-xs text-base-content/50 flex items-center gap-0.5">
                      {getLanguageFlag(friend.nativeLanguage)}
                      {friend.nativeLanguage}
                    </span>
                  </div>
                </div>

                {/* Message button — visible on hover */}
                <Link
                  to={`/chat/${friend._id}`}
                  className="opacity-0 group-hover:opacity-100 transition-opacity btn btn-ghost btn-xs btn-circle"
                  title="Message"
                >
                  <MessageSquareIcon className="size-4 text-primary" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* USER PROFILE SECTION */}
      <div className="p-4 border-t border-base-300">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src={authUser?.profilePic} alt="User Avatar" />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">{authUser?.fullName}</p>
            <p className="text-xs text-success flex items-center gap-1">
              <span className="size-2 rounded-full bg-success inline-block" />
              Online
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};
export default Sidebar;
 
