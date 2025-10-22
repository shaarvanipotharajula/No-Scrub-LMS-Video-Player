# 🎓 No-Scrub LMS Video Player (React)

A custom React component for Learning Management Systems (LMS) that **prevents users from skipping or seeking through videos**, ensuring that each video is watched in full while still providing essential playback controls.

---

## 🚀 Features

✅ **No-Seek Timeline** — Users cannot click, drag, or skip forward/backward on the timeline.  
✅ **Essential Controls Only** — Play/Pause, Volume, Fullscreen, Progress Bar, and Time Display.  
✅ **Keyboard Seeking Disabled** — Arrow keys do not allow jumping.  
✅ **Real-Time Progress** — Progress bar updates visually as the video plays.  
✅ **Completion Callback** — Fires a custom function when the video ends.  
✅ **Responsive UI** — Works across desktop and mobile screens.

---

## 🧩 Tech Stack

- **Framework:** React (Vite)
- **Video Library:** [Plyr-React]
- **Styling:** CSS (custom + Plyr default)

## Install dependencies:

npm install

## Run the app:

npm run dev


Open the local server link (default: http://localhost:5173)

🧠 Design Choices

**Library Choice**: Used Plyr-React for its modular design, ease of control customization, and built-in accessibility support.

**No-Seek Logic**: Prevents seeking via:

Event listeners on seeking and seeked.

Keyboard shortcut interception.

CSS protection against pointer events.

**User Experience**: The layout mimics modern video players like YouTube for intuitive interaction while maintaining LMS compliance.


🏁 Expected Behavior

When you click Play, the video starts.

The timeline fills as the video progresses.

You cannot seek forward or backward by clicking or dragging.

Volume and Fullscreen toggles work normally.

On video completion, the onComplete callback is triggered.


🏆 Author
Shaarvani Potharajula
 Frontend Enthusiast
 shaarvanipotharajula@gmail.com
 GitHub Link: https://github.com/shaarvanipotharajula?tab=repositories