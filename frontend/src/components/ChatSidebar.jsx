import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getUserFriends } from "../lib/api";
import { MessageCircle, Search, X } from "lucide-react";
import { useNavigate, useParams } from "react-router";

const ChatSidebar = ({ isOpen, onClose }) => {
    const navigate = useNavigate();
    const { id: currentUserId } = useParams();
    const [searchQuery, setSearchQuery] = useState("");

    const { data: friends = [], isLoading } = useQuery({
        queryKey: ["friends"],
        queryFn: getUserFriends,
    });

    const filteredFriends = friends.filter((friend) =>
        friend.fullName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleUserSelect = (userId) => {
        navigate(`/chat/${userId}`);
        if (onClose) onClose(); // Close sidebar on mobile after selection
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <div
                className={`
          fixed lg:static top-16 bottom-0 left-0 z-50
          w-80 lg:w-full h-[calc(100vh-4rem)] lg:h-full
          bg-gradient-to-b from-base-100 to-base-200
          border-r border-base-300
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="p-4 border-b border-base-300">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-bold text-base-content">
                                Messages
                            </h2>
                            <button
                                onClick={onClose}
                                className="lg:hidden btn btn-ghost btn-sm btn-circle"
                            >
                                <X className="size-5" />
                            </button>
                        </div>

                        {/* Search Bar */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-base-content/50" />
                            <input
                                type="text"
                                placeholder="Search conversations..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="input input-bordered w-full pl-10 pr-4 bg-base-200 focus:bg-base-100 transition-colors"
                            />
                        </div>
                    </div>

                    {/* User List */}
                    <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
                        {isLoading ? (
                            <div className="flex justify-center py-8">
                                <span className="loading loading-spinner loading-md text-primary" />
                            </div>
                        ) : filteredFriends.length === 0 ? (
                            <div className="text-center py-8 px-4">
                                <MessageCircle className="size-12 mx-auto mb-3 text-base-content/30" />
                                <p className="text-sm text-base-content/60">
                                    {searchQuery ? "No conversations found" : "No friends yet"}
                                </p>
                            </div>
                        ) : (
                            filteredFriends.map((friend) => {
                                const isActive = friend._id === currentUserId;
                                return (
                                    <button
                                        key={friend._id}
                                        onClick={() => handleUserSelect(friend._id)}
                                        className={`
                      w-full p-3 rounded-lg text-left
                      transition-all duration-200
                      hover:bg-base-200 hover:shadow-md hover:scale-[1.02]
                      ${isActive
                                                ? "bg-primary/10 border-2 border-primary shadow-lg"
                                                : "bg-base-100 border border-transparent"
                                            }
                    `}
                                    >
                                        <div className="flex items-center gap-3">
                                            {/* Avatar with Online Status */}
                                            <div className="relative">
                                                <div className="avatar">
                                                    <div className="w-12 h-12 rounded-full ring-2 ring-base-300">
                                                        <img
                                                            src={friend.profilePic}
                                                            alt={friend.fullName}
                                                            onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(friend.fullName)}&background=random`; }}
                                                        />
                                                    </div>
                                                </div>
                                                {/* Online Status Badge */}
                                                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-success rounded-full border-2 border-base-100" />
                                            </div>

                                            {/* User Info */}
                                            <div className="flex-1 min-w-0">
                                                <h3
                                                    className={`font-semibold truncate ${isActive ? "text-primary" : "text-base-content"
                                                        }`}
                                                >
                                                    {friend.fullName}
                                                </h3>
                                                <p className="text-xs text-base-content/60 truncate">
                                                    {friend.bio || "Click to start chatting"}
                                                </p>
                                            </div>

                                            {/* Active Indicator */}
                                            {isActive && (
                                                <div className="flex-shrink-0">
                                                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                                                </div>
                                            )}
                                        </div>
                                    </button>
                                );
                            })
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default ChatSidebar;
