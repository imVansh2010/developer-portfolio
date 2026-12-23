import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "./icons.jsx";

const FADE_MS = 400;
const canHover = window.matchMedia("(hover: hover)").matches;

/* A still image that fades into a silent recording while `playing` is true. */
export default function ProjectClip({ project, playing, onToggle }) {
  const { name, clip } = project;
  const videoRef = useRef(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (playing) {
      /* play() rejects if it's interrupted or blocked. The still stays up then. */
      video.play().catch(() => {});
      return undefined;
    }
    /* Rewind once the still has faded back in. */
    const rewind = setTimeout(() => {
      video.pause();
      video.currentTime = 0;
    }, FADE_MS);
    return () => clearTimeout(rewind);
  }, [playing]);

  return (
    <div className="relative aspect-16/10 shrink-0 overflow-hidden border-b border-line bg-raised">
      <video
        ref={videoRef}
        src={clip.src}
        muted
        loop
        playsInline
        preload={canHover ? "auto" : "none"}
        aria-hidden="true"
        onPlaying={() => setShowVideo(true)}
        onPause={() => setShowVideo(false)}
        className="absolute inset-0 size-full object-cover object-left"
      />
      <img
        src={clip.poster}
        alt={clip.description}
        width="960"
        height="600"
        className={`absolute inset-0 size-full object-cover object-left transition-opacity ease-out ${
          playing && showVideo ? "opacity-0" : "opacity-100"
        }`}
        style={{ transitionDuration: `${FADE_MS}ms` }}
      />
      <button
        type="button"
        onClick={onToggle}
        aria-label={`${playing ? "Pause" : "Play"} the ${name} clip`}
        className="absolute right-3 bottom-3 inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-page/75 backdrop-blur-md transition-colors duration-200 hover:bg-page"
      >
        {playing ? <PauseIcon size={15} /> : <PlayIcon size={15} className="translate-x-px" />}
      </button>
    </div>
  );
}
