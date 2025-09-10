import React from "react";
import LiquidEther from "../ui/LiquidEther";
import "./home.css";

const Home: React.FC = () => {
  return (
    <section id="home" className="home-section">
      {/* Background */}
      <LiquidEther
        className="liquid-ether-container"
        colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
        mouseForce={20}
        cursorSize={100}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.5}
        autoIntensity={2.2}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
      />

      {/* Foreground Content */}
      <div className="home-content">
        <h1>
          Building the next <span>era of marketing</span>
        </h1>
        <p>
          Customize every element with Optun’s intuitive design tools and robust
          editing options
        </p>
        <button className="cta-button">Get Started</button>
      </div>
    </section>
  );
};

export default Home;
