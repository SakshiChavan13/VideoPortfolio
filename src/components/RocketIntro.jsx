import { useEffect, useState } from "react";
import "./RocketIntro.css";

function RocketIntro({ onDone }) {
  const [phase, setPhase] = useState("idle"); // idle → launch → fade

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("launch"), 400);
    const t2 = setTimeout(() => setPhase("fade"), 1800);
    const t3 = setTimeout(() => onDone(), 2400);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  return (
    <div className={`rocket-intro ${phase}`}>
      <div className="rocket-wrap">
        <div className="rocket">
          {/* body */}
          <div className="r-nose" />
          <div className="r-body">
            <div className="r-window" />
          </div>
          <div className="r-fins">
            <div className="r-fin left" />
            <div className="r-fin right" />
          </div>
          {/* exhaust */}
          <div className="r-exhaust">
            <div className="flame f1" />
            <div className="flame f2" />
            <div className="flame f3" />
          </div>
        </div>
        {/* stars */}
        {[...Array(30)].map((_, i) => (
          <div key={i} className="star" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 1.5}s`,
            width: `${Math.random() * 2 + 1}px`,
            height: `${Math.random() * 2 + 1}px`,
          }} />
        ))}
      </div>
      <p className="intro-text">Tanmay Jambhulkar</p>
    </div>
  );
}

export default RocketIntro;
