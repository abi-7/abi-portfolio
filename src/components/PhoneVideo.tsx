import { useRef, useState, type CSSProperties } from "react";
import { PlayIcon } from "./Icons";
import { pauseOtherVideos } from "../lib/video";

type Props = {
  src: string;
  poster: string;
  /** Accessible label, e.g. "Play Soundpeats video". */
  label: string;
  /** Width of the phone frame in px. */
  width: number;
  aspectRatio?: string;
  videoRadius?: number;
};

/**
 * A video inside an iPhone-style frame. Shows its poster with a blue play
 * button at rest; clicking plays in place with sound and native controls.
 * Never autoplays; starting it pauses any other playing video.
 */
export function PhoneVideo({
  src,
  poster,
  label,
  width,
  aspectRatio = "9 / 19",
  videoRadius = 32,
}: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    pauseOtherVideos(v);
    void v.play();
  };

  const videoStyle: CSSProperties = {
    display: "block",
    width,
    aspectRatio,
    objectFit: "cover",
    borderRadius: videoRadius,
    background: "#000",
  };

  return (
    <div className="phone" style={{ width }}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls={playing}
        preload="none"
        playsInline
        aria-label={label}
        style={videoStyle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {!playing && (
        <button type="button" className="play-overlay" aria-label={label} onClick={play}>
          <PlayIcon />
        </button>
      )}
    </div>
  );
}
