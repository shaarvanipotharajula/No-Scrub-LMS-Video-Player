import React from "react";
import NoScrubVideoPlayer from "./components/NoScrubVideoPlayer";

function App() {
  const handleComplete = () => {
    alert("🎉 Video completed!");
  };

  return (
    <div className="App">
      <h1>No-Scrub LMS Video Player</h1>
      <NoScrubVideoPlayer src="/sample.mp4" onComplete={handleComplete} />
    </div>
  );
}

export default App;

