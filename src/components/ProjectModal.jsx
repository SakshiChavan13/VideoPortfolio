import { useState, useRef, useEffect } from "react";

function ProjectModal({ project, onClose }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const videoRef = useRef(null);
  const videos = project.videos;

  // autoplay when a video is selected
  useEffect(() => {
    if (activeIndex !== null && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play();
    }
  }, [activeIndex]);

  // close on overlay click
  const handleOverlay = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const go = (dir) => {
    setActiveIndex((i) => (i + dir + videos.length) % videos.length);
  };

  return (
    <div className="modal-overlay" onClick={handleOverlay}>
      <div className="modal">

        <button className="close-button" onClick={onClose}>×</button>

        {activeIndex === null ? (
          /* ── PICKER VIEW ── */
          <>
            <div className="modal-header">
              <p className="modal-category">{project.category}</p>
              <h2 className="modal-title">{project.title}</h2>
              <p className="modal-subtitle">Select a video to play</p>
            </div>

            <div className="video-grid">
              {videos.map((v, i) => (
                <div
                  key={i}
                  className="video-thumb"
                  onClick={() => setActiveIndex(i)}
                >
                  <img src={`${v.thumb}&w=600&q=80`} alt={v.title} />
                  <div className="video-thumb-overlay">
                    <div className="play-icon">▶</div>
                  </div>
                  <p>{v.title}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* ── PLAYER VIEW ── */
          <>
            <div className="player-top">
              <button className="back-btn" onClick={() => setActiveIndex(null)}>
                ← Back
              </button>
              <span className="player-count">
                {activeIndex + 1} / {videos.length}
              </span>
            </div>

            <video
              ref={videoRef}
              controls
              autoPlay
              poster={videos[activeIndex].thumb}
            >
              <source src={videos[activeIndex].src} type="video/mp4" />
            </video>

            <div className="player-footer">
              <div className="player-info">
                <p className="modal-category">{project.category}</p>
                <h2 className="modal-title">{videos[activeIndex].title}</h2>
              </div>
              <div className="player-nav">
                <button onClick={() => go(-1)}>&#8592; Prev</button>
                <button onClick={() => go(1)}>Next &#8594;</button>
              </div>
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default ProjectModal;
