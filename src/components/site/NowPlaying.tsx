import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import cover from "@/assets/music/end-of-beginning.jpg";

const track = {
  title: "End of Beginning",
  artist: "Djo",
  id: "3qhlB30KknSejmIvZZLjOD",
  url: "https://open.spotify.com/track/3qhlB30KknSejmIvZZLjOD",
};

/*
 * Spotify's embed player is driven over postMessage, the same protocol its
 * iFrame API script uses. Talking to it directly keeps that third-party
 * script (which relies on eval) off the page, so the CSP can stay strict.
 */
const SPOTIFY_ORIGIN = "https://open.spotify.com";
const EMBED_SRC = `${SPOTIFY_ORIGIN}/embed/track/${track.id}?utm_source=iframe-api`;

type PlaybackState = { isPaused: boolean; position: number; duration: number };
type EmbedMessage = { type?: string; payload?: Partial<PlaybackState> };

function SpotifyMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.5 17.3a.75.75 0 0 1-1 .25c-2.85-1.74-6.43-2.13-10.66-1.17a.75.75 0 1 1-.33-1.46c4.62-1.06 8.6-.6 11.75 1.33.36.22.47.69.25 1.05Zm1.47-3.27a.94.94 0 0 1-1.29.31c-3.26-2-8.23-2.58-12.09-1.41a.94.94 0 0 1-.54-1.8c4.4-1.33 9.88-.69 13.61 1.6.44.27.58.85.31 1.3Zm.13-3.4C15.18 8.3 8.73 8.08 5 9.22a1.13 1.13 0 1 1-.65-2.16c4.28-1.3 11.4-1.05 15.89 1.62a1.13 1.13 0 0 1-1.15 1.94Z" />
    </svg>
  );
}

const fmt = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

export function NowPlaying() {
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState({ position: 0, duration: 0 });
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const readyRef = useRef(false);
  const queueRef = useRef<string[]>([]);

  const send = (command: string) => {
    const win = iframeRef.current?.contentWindow;
    if (!readyRef.current || !win) {
      queueRef.current.push(command);
      return;
    }
    win.postMessage({ command }, SPOTIFY_ORIGIN);
  };

  useEffect(() => {
    if (!opened) return;
    const onMessage = (e: MessageEvent<EmbedMessage>) => {
      // Only trust messages from our own Spotify frame.
      if (e.origin !== SPOTIFY_ORIGIN || e.source !== iframeRef.current?.contentWindow) return;
      const { type, payload } = e.data ?? {};
      if (type === "ready") {
        readyRef.current = true;
        send("load_complete_ack");
        const queued = queueRef.current;
        queueRef.current = [];
        queued.forEach(send);
      } else if (type === "playback_update" && payload) {
        setPlaying(payload.isPaused === false);
        setProgress({ position: payload.position ?? 0, duration: payload.duration ?? 0 });
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [opened]);

  const onToggle = () => {
    if (!opened) {
      setOpened(true);
      queueRef.current.push("play");
    } else {
      send("toggle");
    }
  };

  const pct = progress.duration ? (progress.position / progress.duration) * 100 : 0;

  return (
    <div className={`relative ${playing ? "is-playing" : ""}`}>
      <div className="relative flex items-center gap-4">
        {/* Vinyl + sleeve */}
        <div className="relative h-24 w-24 shrink-0 sm:h-28 sm:w-28">
          <motion.div
            className="vinyl absolute inset-0 rounded-full border border-outline shadow-[0_0_0_2px_#0a0a0a]"
            animate={{ x: opened ? 52 : 22 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            <img
              src={cover}
              alt=""
              className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
            />
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
          </motion.div>
          <img
            src={cover}
            alt={`${track.title} cover art`}
            width={300}
            height={300}
            className="relative z-10 h-full w-full -rotate-3 border-2 border-ink object-cover shadow-[4px_4px_0_0_var(--color-ink)]"
          />
          {/* floating notes while playing */}
          {playing
            ? ["♪", "♫", "♪"].map((n, i) => (
                <span
                  key={i}
                  className="music-note pointer-events-none absolute -top-1 right-0 z-20 font-display text-lg text-ink"
                  style={
                    {
                      animationDelay: `${i * 0.85}s`,
                      "--dx": `${16 + i * 14}px`,
                    } as React.CSSProperties
                  }
                  aria-hidden="true"
                >
                  {n}
                </span>
              ))
            : null}
        </div>

        {/* Track info */}
        <div className="relative z-10 ml-14 min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <SpotifyMark className="h-4 w-4 text-ink" />
            <span className="font-label text-[11px] font-bold uppercase text-ink/80">
              {playing ? "Now playing" : "// On repeat while coding"}
            </span>
          </div>
          <a
            href={track.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block truncate font-display text-2xl uppercase leading-tight text-ink hover:underline sm:text-3xl"
          >
            {track.title}
          </a>
          <div className="mt-1 flex items-center gap-3">
            <span className="font-body text-sm font-semibold text-ink/70">{track.artist}</span>
            <span className="flex h-4 items-end gap-[3px]" aria-hidden="true">
              {[0, 0.2, 0.45, 0.1, 0.3].map((d, i) => (
                <span
                  key={i}
                  className="eq-bar block h-full w-[3px] bg-ink"
                  style={{ animationDelay: `${d}s`, animationDuration: `${0.7 + i * 0.12}s` }}
                />
              ))}
            </span>
          </div>
          {/* progress */}
          <div className="mt-3 flex items-center gap-2">
            <span className="w-8 font-label text-[10px] tabular-nums text-ink/70">
              {fmt(progress.position)}
            </span>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink/20">
              <div
                className="h-full rounded-full bg-ink transition-[width] duration-500 ease-linear"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="w-8 text-right font-label text-[10px] tabular-nums text-ink/70">
              {progress.duration ? fmt(progress.duration) : "--:--"}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggle}
          aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
          className="relative z-10 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink text-lime transition-transform hover:scale-110 active:scale-95"
        >
          {playing ? (
            <span
              className="absolute inset-0 animate-ping rounded-full bg-ink/30"
              aria-hidden="true"
            />
          ) : null}
          {playing ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
        </button>
      </div>

      {/* Spotify's own player does the audio but stays invisible, so its
          banners ("Get Spotify" etc.) never show on the page. */}
      {opened ? (
        <iframe
          ref={iframeRef}
          src={EMBED_SRC}
          title={`Spotify player: ${track.title}`}
          allow="autoplay; encrypted-media"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-20 w-full border-0 opacity-0"
        />
      ) : null}
    </div>
  );
}
