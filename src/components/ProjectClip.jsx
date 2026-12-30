import { useEffect, useRef, useState } from "react";
import { ExpandIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons.jsx";

const FADE_MS = 400;
/* The side-by-side card has a frame taller than the recordings, which crops them on the right. */
const FIT = "object-cover lg:max-xl:object-left";
const BUTTON =
  "inline-flex size-10 cursor-pointer items-center justify-center rounded-full bg-page/75 backdrop-blur-md transition-colors duration-200 hover:bg-page";
const canHover = window.matchMedia("(hover: hover)").matches;

/* A still image that fades into a silent recording while `playing` is true.
   Once the recording has `finished`, it stays on its last frame. */
export default function ProjectClip({ project, playing, finished, onToggle, onEnded, onExpand }) {
  const { name, clip } = project;
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const [showVideo, setShowVideo] = useState(false);
  const action = playing ? "Pause" : finished ? "Replay" : "Play";

  useEffect(() => {
    const video = videoRef.current;
    if (playing) {
      /* play() rejects if it's interrupted or blocked. The still stays up then. */
      video.play().catch(() => {});
      return undefined;
    }
    if (finished) {
      video.pause();
      if (video.duration && !video.ended) video.currentTime = video.duration;
      return undefined;
    }
    /* Rewind once the still has faded back in. */
    const rewind = setTimeout(() => {
      video.pause();
      video.currentTime = 0;
      setShowVideo(false);
    }, FADE_MS);
    return () => clearTimeout(rewind);
  }, [playing, finished]);

  return (
    <div ref={frameRef} className="relative aspect-3/2 shrink-0 overflow-hidden border-b border-line bg-raised">
      <video
        ref={videoRef}
        src={clip.src}
        muted
        playsInline
        preload={canHover ? "auto" : "none"}
        aria-hidden="true"
        onPlaying={() => setShowVideo(true)}
        onEnded={onEnded}
        className={`absolute inset-0 size-full ${FIT}`}
      />
      <img
        src={clip.poster}
        alt={clip.description}
        width="1200"
        height="800"
        className={`absolute inset-0 size-full ${FIT} transition-opacity ease-out ${
          (playing || finished) && showVideo ? "opacity-0" : "opacity-100"
        }`}
        style={{ transitionDuration: `${FADE_MS}ms` }}
      />
      <div className="absolute right-3 bottom-3 flex flex-col-reverse gap-2">
        <button type="button" onClick={onToggle} aria-label={`${action} the ${name} clip`} className={BUTTON}>
          {action === "Pause" && <PauseIcon size={15} />}
          {action === "Replay" && <ReplayIcon size={15} />}
          {action === "Play" && <PlayIcon size={15} className="translate-x-px" />}
        </button>
        <button
          type="button"
          onClick={() => onExpand(frameRef.current)}
          aria-label={`Watch the ${name} clip larger`}
          className={BUTTON}
        >
          <ExpandIcon size={15} />
        </button>
      </div>
    </div>
  );
}
