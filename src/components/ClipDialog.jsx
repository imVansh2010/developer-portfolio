import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { CloseIcon, PauseIcon, PlayIcon, ReplayIcon } from "./icons.jsx";

const BUTTON =
  "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors duration-200 hover:bg-line hover:text-fg";
const OPEN = { duration: 450, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" };
const CLOSE = { duration: 300, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" };

const clock = (seconds) => `0:${String(Math.floor(seconds)).padStart(2, "0")}`;

/* The transform that puts the dialog's video exactly over the clip in the card. */
function overCard(dialog, video, frame) {
  const middle = (box) => [box.x + box.width / 2, box.y + box.height / 2];
  const from = frame.getBoundingClientRect();
  const scale = from.width / video.offsetWidth;
  const [fromX, fromY] = middle(from);
  /* The dialog is always centered on the screen, and it grows from its own center. */
  const videoOffset = video.offsetTop + video.offsetHeight / 2 - dialog.clientHeight / 2;
  const x = fromX - document.documentElement.clientWidth / 2;
  const y = fromY - window.innerHeight / 2 - videoOffset * scale;
  return `translate(${x}px, ${y}px) scale(${scale})`;
}

/* A project's clip, large and centered over the page. It grows out of `frame`, the clip in the project's card,
   and shrinks back into it. Escape, the close button, or a click outside closes it. */
export default function ClipDialog({ project, frame, onClose }) {
  const { name, clip } = project;
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const seekRef = useRef(null);
  const timeRef = useRef(null);
  const closing = useRef(false);
  const [action, setAction] = useState("Play");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog.open) return;
    /* The page's scrollbar goes away while the dialog is open. Its width is kept free so the page doesn't shift. */
    const root = document.documentElement;
    root.style.setProperty("--scrollbar", `${window.innerWidth - root.clientWidth}px`);
    dialog.showModal();
    dialog.animate({ opacity: [0, 1] }, { ...OPEN, duration: 180 });
    dialog.animate({ opacity: [0, 1] }, { ...OPEN, pseudoElement: "::backdrop" });
    if (!reducedMotion) dialog.animate({ transform: [overCard(dialog, videoRef.current, frame), "none"] }, OPEN);
  }, [frame, reducedMotion]);

  /* Moves the bar on every frame. This skips React state, which would re-render the dialog 60 times a second. */
  useEffect(() => {
    let request = requestAnimationFrame(function update() {
      const { currentTime, duration } = videoRef.current;
      if (duration) {
        const seek = seekRef.current;
        const time = `${clock(currentTime)} / ${clock(duration)}`;
        seek.max = duration;
        seek.value = currentTime;
        seek.style.setProperty("--played", currentTime / duration);
        if (timeRef.current.textContent !== time) {
          timeRef.current.textContent = time;
          seek.setAttribute("aria-valuetext", time);
        }
      }
      request = requestAnimationFrame(update);
    });
    return () => cancelAnimationFrame(request);
  }, []);

  async function close() {
    if (closing.current) return;
    closing.current = true;
    const dialog = dialogRef.current;
    videoRef.current.pause();
    if (!reducedMotion) dialog.animate({ transform: overCard(dialog, videoRef.current, frame) }, CLOSE);
    dialog.animate({ opacity: 0 }, { ...CLOSE, pseudoElement: "::backdrop" });
    const fade = dialog.animate({ opacity: 0 }, { ...CLOSE, duration: 140, delay: reducedMotion ? 0 : 160 });
    await fade.finished;
    dialog.close();
  }

  /* Playing a clip that has ended starts it over. */
  function toggle() {
    const video = videoRef.current;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  function updateAction(event) {
    const { paused, ended } = event.currentTarget;
    setAction(!paused ? "Pause" : ended ? "Replay" : "Play");
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${name} clip`}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClose={onClose}
      /* The content covers the whole dialog, so a click on the dialog itself landed on the backdrop. */
      onClick={(event) => event.target === event.currentTarget && close()}
      className="clip-dialog m-auto w-[min(100vw-2rem,80rem,(100dvh-9rem)*1.5)] max-w-none overflow-hidden rounded-[0.875rem] border border-line-strong bg-tile text-fg"
    >
      <div className="flex items-center justify-between py-1.5 pr-2 pl-5">
        <h3 className="font-medium tracking-tight">{name}</h3>
        <button type="button" onClick={close} aria-label="Close" className={BUTTON}>
          <CloseIcon size={18} />
        </button>
      </div>
      <video
        ref={videoRef}
        src={clip.large}
        poster={clip.poster}
        aria-label={clip.description}
        autoPlay={!reducedMotion}
        onClick={toggle}
        onPlay={updateAction}
        onPause={updateAction}
        onEnded={updateAction}
        onSeeked={updateAction}
        muted
        playsInline
        className="block aspect-3/2 w-full bg-black"
      />
      <div className="flex items-center gap-3 py-1.5 pr-5 pl-2">
        <button type="button" onClick={toggle} aria-label={action} className={BUTTON}>
          {action === "Pause" && <PauseIcon size={17} />}
          {action === "Replay" && <ReplayIcon size={17} />}
          {action === "Play" && <PlayIcon size={17} />}
        </button>
        <input
          ref={seekRef}
          type="range"
          min="0"
          max="1"
          step="any"
          defaultValue="0"
          aria-label="Position in the clip"
          onInput={(event) => {
            videoRef.current.currentTime = event.currentTarget.value;
          }}
          className="seek-bar"
        />
        <span ref={timeRef} className="shrink-0 text-sm text-muted tabular-nums">
          0:00
        </span>
      </div>
    </dialog>
  );
}
