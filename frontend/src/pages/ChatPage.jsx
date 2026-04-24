import { useEffect, useState } from "react";
import { useParams } from "react-router";
import useAuthUser from "../hooks/useAuthUser";
import { useQuery } from "@tanstack/react-query";
import { getStreamToken } from "../lib/api";
import { VideoIcon, Menu } from "lucide-react";

import {
  Channel,
  ChannelHeader,
  Chat,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react";

import { StreamChat } from "stream-chat";
import toast from "react-hot-toast";

import ChatLoader from "../components/ChatLoader";
import ChatSidebar from "../components/ChatSidebar";
import CustomMessageInput from "../components/CustomMessageInput";

import "stream-chat-react/dist/css/v2/index.css";

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY;

const ChatPage = () => {
  const { id: targetUserId } = useParams();

  const [chatClient, setChatClient] = useState(null);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { authUser } = useAuthUser();

  const { data: tokenData, isError: tokenError } = useQuery({
    queryKey: ["streamToken"],
    queryFn: getStreamToken,
    enabled: !!authUser,
    retry: 3,
  });

  useEffect(() => {
    const initChat = async () => {
      if (!tokenData?.token || !authUser) return;

      try {
        console.log("Initializing stream chat client...");

        if (!STREAM_API_KEY) {
          throw new Error("Stream API key is missing. Please check your .env file.");
        }

        const client = StreamChat.getInstance(STREAM_API_KEY, { timeout: 6000 });

        await client.connectUser(
          {
            id: authUser._id,
            name: authUser.fullName,
            image: authUser.profilePic,
          },
          tokenData.token
        );

        // Create unique channel ID by sorting user IDs
        const channelId = [authUser._id, targetUserId].sort().join("-");

        const currChannel = client.channel("messaging", channelId, {
          members: [authUser._id, targetUserId],
        });

        await currChannel.watch();

        setChatClient(client);
        setChannel(currChannel);

      } catch (error) {
        console.error("Error initializing chat:", error);
        toast.error(error.message || "Could not connect to chat. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    initChat();

    // Cleanup function
    return () => {
      if (chatClient) {
        chatClient.disconnectUser().catch(console.error);
      }
    };
  }, [tokenData, authUser, targetUserId]);

  useEffect(() => {
    if (tokenError) {
      toast.error("Failed to get chat token. Please refresh the page.");
      setLoading(false);
    }
  }, [tokenError]);

  const handleVideoCall = () => {
    if (channel) {
      const callUrl = `${window.location.origin}/call/${channel.id}`;

      channel.sendMessage({
        text: `📞 I've started a video call. Join me here: ${callUrl}`,
      }).catch((error) => {
        console.error("Error sending video call message:", error);
        toast.error("Failed to send video call link");
      });

      toast.success("Video call link sent successfully!");
    }
  };

  if (loading || !chatClient || !channel) return <ChatLoader />;

  return (
    <div className="w-full bg-base-200" style={{ height: "calc(100vh - 4rem)" }}>
      <div className="flex h-full w-full max-w-7xl mx-auto bg-base-100 shadow-2xl lg:rounded-none overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] w-full h-full">
          {/* Sidebar */}
          <ChatSidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          {/* Chat Area */}
          <div className="flex flex-col min-h-0 h-full">
            <Chat client={chatClient}>
              <Channel channel={channel}>
                <Window>
                  <div className="h-full flex flex-col">
                    {/* Header with Menu Toggle and Call Button */}
                    <div className="flex-none flex items-center gap-3 p-4 border-b border-base-300 bg-gradient-to-r from-base-100 to-base-200">
                      {/* Mobile Menu Toggle */}
                      <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="lg:hidden btn btn-ghost btn-sm btn-circle"
                        aria-label="Open sidebar"
                      >
                        <Menu className="size-5" />
                      </button>

                      {/* Channel Header */}
                      <div className="flex-1">
                        <ChannelHeader />
                      </div>

                      {/* Call Button */}
                      <button
                        onClick={handleVideoCall}
                        className="btn btn-primary btn-sm gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
                        aria-label="Start video call"
                      >
                        <VideoIcon className="size-4" />
                        <span className="hidden sm:inline font-semibold">Start Call</span>
                      </button>
                    </div>

                    {/* Message List */}
                    <div className="flex-1 min-h-0 overflow-y-auto">
                      <MessageList />
                    </div>

                    {/* Message Input with integrated Translator */}
                    <div className="flex-none">
                      <CustomMessageInput />
                    </div>
                  </div>
                </Window>
                <Thread />
              </Channel>
            </Chat>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;

