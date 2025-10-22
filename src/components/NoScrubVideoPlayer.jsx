import React, { useRef } from "react";
import Plyr from "plyr-react";
import "plyr-react/plyr.css";
import "./NoScrubVideoPlayer.css";

const NoScrubVideoPlayer = ({ src, onComplete }) => {
  const playerRef = useRef(null);

  const handleReady = (player) => {
    let lastTime = 0;

    // Prevent seeking via progress bar or programmatically
    const preventSeek = () => {
      const tolerance = 0.5;
      if (Math.abs(player.currentTime - lastTime) > tolerance) {
        player.currentTime = lastTime;
      }
    };
    player.on("seeking", preventSeek);
    player.on("seeked", preventSeek);

    // Trigger onComplete
    player.on("ended", () => {
      if (onComplete) onComplete();
    });
  };

  return (
    <div className="no-scrub-wrapper">
      <Plyr
        ref={playerRef}
        source={{
          type: "video",
          sources: [{ src, type: "video/mp4" }],
        }}
        options={{
          controls: [
            "play-large",
            "play",
            "progress",
            "current-time",
            "mute",
            "volume",
            "settings",
            "fullscreen",
          ],
          keyboard: { focused: false, global: false }, // DISABLE all keyboard shortcuts
        }}
        onReady={handleReady}
      />
    </div>
  );
};

export default NoScrubVideoPlayer;
