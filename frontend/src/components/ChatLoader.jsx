import { MessageCircle, Loader2 } from "lucide-react";

function ChatLoader() {
  return (
    <div className="h-screen flex flex-col items-center justify-center p-4 bg-base-200 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main loader content */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Animated icon container */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-30 animate-ping"></div>
          <div className="relative bg-primary/10 backdrop-blur-lg rounded-full p-6 border-2 border-primary/30 shadow-2xl">
            <MessageCircle className="size-16 text-primary animate-bounce" strokeWidth={1.5} />
          </div>
        </div>

        {/* Loading spinner */}
        <div className="flex items-center gap-3 mb-4">
          {/* <Loader2 className="size-8 text-primary animate-spin" strokeWidth={2.5} /> */}
          <div className="flex gap-1.5">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
          </div>
        </div>

        {/* Loading text */}
        <p className="text-base-content text-xl font-semibold tracking-wide mb-2">
          Connecting to chat...
        </p>
        <p className="text-base-content/70 text-sm font-medium">
          Setting up your secure connection
        </p>

        {/* Progress bar */}
        <div className="mt-8 w-64 h-1 bg-base-300 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

export default ChatLoader;