"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Pause, Play } from "lucide-react";

type Props = { name: string; type: "rozlewna" | "zasypywana" | "zacierana" | "platki-delikatne" | "platki-geste"; autoPlayOnView?: boolean };

export default function LayerDemo({ name, type, autoPlayOnView = true }: Props) {
  const panel = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"ready" | "playing" | "paused" | "ended">("ready");
  const path = "/warstwy/" + type;

  useEffect(() => {
    const video = panel.current;
    if (!video || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(([entry]) => {
      if (motion.matches || entry.intersectionRatio < 0.4) return;
      observer.disconnect();
      if (video.paused && !video.currentTime) void video.play().catch(() => {});
    }, { threshold: 0.4 });
    function syncMotion() {
      if (!video) return;
      if (motion.matches) {
        observer.disconnect();
        video.pause();
        video.load();
        setStatus("ready");
      } else if (autoPlayOnView) {
        observer.observe(video);
      }
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      motion.removeEventListener("change", syncMotion);
      observer.disconnect();
    };
  }, [autoPlayOnView]);

  function toggle() {
    const video = panel.current;
    if (!video) return;
    if (!video.paused) video.pause();
    else {
      if (video.ended) video.currentTime = 0;
      void video.play().catch(() => {});
    }
  }

  const Icon = status === "playing" ? Pause : status === "ended" ? RotateCcw : Play;
  const label = { ready: "Odtwórz", playing: "Wstrzymaj", paused: "Wznów", ended: "Powtórz" }[status];
  return (
    <div className="mb-4 overflow-hidden rounded-xl bg-[#eff5f1]">
      <video ref={panel} className="block h-auto w-full" width={640} height={360}
        src={path + ".mp4"} poster={path + ".webp"} preload="none" muted playsInline aria-hidden="true"
        onPlaying={() => setStatus("playing")}
        onPause={e => setStatus(e.currentTarget.ended ? "ended" : "paused")}
        onEnded={() => setStatus("ended")} />
      <button type="button" className="flex min-h-11 w-full items-center justify-center gap-2 text-sm font-bold text-[var(--pine)] hover:bg-[#dcece3] focus-visible:outline-offset-[-4px] motion-reduce:hidden"
        aria-label={label + " animację — posadzka " + name.toLowerCase()} onClick={toggle}>
        <Icon aria-hidden size={15} /> {label} animację
      </button>
    </div>
  );
}
