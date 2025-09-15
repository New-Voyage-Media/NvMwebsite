import React from "react";
import LiquidEther from "../ui/LiquidEther";
import "./home.css";
import ThreeFbxViewer from "./ThreeFbxViewer";

const Home: React.FC = () => {
  return (
    <section id="home" className="home-section">
      {/* Background effect */}
      <LiquidEther
        className="liquid-ether-container"
        colors={["#223165ff", "#0055ffff", "#4067a0ff", "#a86187ff"]}// bright neon colors for black background
        mouseForce={20}
        cursorSize={100}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={1}       // higher resolution for sharper color
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.5}
        autoIntensity={3}    // stronger color glow
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
      />

      {/* Content flexbox */}
      <div className="home-flex">
        {/* Text on the left */}
        <div className="home-content">
          <h1>
            Leading the next <span>era of media and tech</span>
          </h1>
          <p>
            From cinematic visuals to smart digital solutions, we make every story unforgettable—<strong>Storytelling Redefined</strong>.
          </p>
          <button className="cta-button">Get Started</button>
        </div>

        {/* 3D camera on the right */}
        <div className="home-3d">
          <ThreeFbxViewer />
        </div>
      </div>
    </section>
  );
};

export default Home;
