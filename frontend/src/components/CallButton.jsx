import { VideoIcon } from "lucide-react";

function CallButton({ handleVideoCall }) {
  return (
    <div className="absolute top-4 right-16 z-50">
      <button
        onClick={handleVideoCall}
        className="btn btn-primary gap-2 shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Start video call"
      >
        <VideoIcon className="size-5" />
        <span className="hidden sm:inline font-semibold">Start Call</span>
      </button>
    </div>
  );
}

export default CallButton;
