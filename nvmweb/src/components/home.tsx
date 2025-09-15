import React, { useEffect, useState } from "react";
import LiquidEther from "../ui/LiquidEther";
import "./home.css";
// Removed section.css import - styles moved to home.css
import ThreeFbxViewer from "./ThreeFbxViewer";
import { motion } from "framer-motion";

const Home: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* ===================== HOME ===================== */}
      <section id="home" className="home-section">
        <LiquidEther
          className="liquid-ether-container"
          colors={["#223165ff", "#0055ffff", "#4067a0ff", "#a86187ff"]}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={1}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={3}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />

        <div className="home-flex">
          <div className={`home-content ${visible ? "visible" : ""}`}>
            <h1>
              Leading the next <span>era of media and tech</span>
            </h1>
            <p>
              From cinematic visuals to smart digital solutions, we make every story unforgettable—<strong>Storytelling Redefined</strong>.
            </p>
            <button className="cta-button">Get Started</button>
          </div>

          <div className="home-3d">
            <ThreeFbxViewer />
          </div>
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section id="about" style={{
        width: '100%',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        color: '#fff',
        background: '#2a2540',
        position: 'relative',
        zIndex: 1,
        margin: 0,
        padding: 0,
        boxSizing: 'border-box'
      }}>
        <motion.div
          style={{ 
            maxWidth: '600px', 
            padding: '2rem',
            zIndex: 2,
            position: 'relative'
          }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={{ 
            fontSize: 'clamp(2rem, 4vw, 3rem)', 
            marginBottom: '1rem', 
            fontWeight: 700,
            margin: '0 0 1rem 0'
          }}>About Us</h1>
          <p style={{ 
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', 
            lineHeight: 1.6, 
            opacity: 0.9,
            margin: 0
          }}>We fuse media creativity with cutting-edge tech to redefine storytelling.</p>
        </motion.div>
      </section>

      {/* ===================== WORK ===================== */}
      <section id="work" style={{
        width: '100%',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        color: '#fff',
        background: '#2b2b3b',
        position: 'relative',
        zIndex: 1,
        margin: 0,
        padding: 0,
        boxSizing: 'border-box'
      }}>
        <div style={{ 
          maxWidth: '600px', 
          padding: '2rem',
          zIndex: 2,
          position: 'relative'
        }}>
          <h2 style={{ 
            fontSize: 'clamp(2rem, 4vw, 3rem)', 
            marginBottom: '1rem', 
            fontWeight: 700,
            margin: '0 0 1rem 0'
          }}>Our Work</h2>
          <p style={{ 
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', 
            lineHeight: 1.6, 
            opacity: 0.9,
            margin: 0
          }}>Check our amazing projects</p>
        </div>
      </section>
{/* ===================== CONTACT ===================== */}
<section id="get-in-touch" style={{
  width: '100%',
  height: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  textAlign: 'center',
  color: '#fff',
  background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)',
  position: 'relative',
  zIndex: 1,
  margin: 0,
  padding: '2rem',
  boxSizing: 'border-box'
}}>
  {/* Background particles/dots effect */}
  <div style={{
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
    backgroundSize: '50px 50px',
    opacity: 0.3,
    zIndex: 1
  }} />
  
  <motion.div
    style={{ 
      maxWidth: '600px',
      zIndex: 2,
      position: 'relative'
    }}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    {/* Header badge */}
    <div style={{
      display: 'inline-block',
      background: 'rgba(255, 255, 255, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '20px',
      padding: '8px 16px',
      fontSize: '14px',
      marginBottom: '2rem',
      backdropFilter: 'blur(10px)'
    }}>
      NewVoyage Media 🚀 Contact Us
    </div>

    <h1 style={{ 
      fontSize: 'clamp(2.5rem, 6vw, 4rem)', 
      fontWeight: 700,
      margin: '0 0 1rem 0',
      lineHeight: 1.2
    }}>
      Great stories start<br />
      with a  <em style={{ fontStyle: 'italic', color: '#8b9dc3' }}>conversation.</em>
    </h1>
    
    <p style={{ 
      fontSize: 'clamp(1.1rem, 2.5vw, 1.3rem)', 
      lineHeight: 1.6, 
      opacity: 0.8,
      margin: '0 0 3rem 0',
      color: '#b0b8c4'
    }}>
      Ready to transform your vision into reality? Let's create something amazing together.
    </p>

    {/* Email form */}
    <div style={{
      display: 'flex',
      gap: '12px',
      maxWidth: '500px',
      margin: '0 auto',
      flexWrap: 'wrap',
      justifyContent: 'center'
    }}>
      <input 
        type="email" 
        placeholder="Your Email Address"
        style={{
          flex: '1',
          minWidth: '280px',
          padding: '16px 20px',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          background: 'rgba(255, 255, 255, 0.05)',
          color: '#fff',
          fontSize: '16px',
          backdropFilter: 'blur(10px)',
          outline: 'none'
        }}
      />
      <button style={{
        padding: '16px 32px',
        borderRadius: '12px',
        border: 'none',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: '#fff',
        fontSize: '16px',
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        whiteSpace: 'nowrap'
      }}>
        Get In Touch
      </button>
    </div>
  </motion.div>

  {/* Curved bottom element */}
  <div style={{
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    height: '200px',
    background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.02) 100%)',
    borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
    zIndex: 1
  }} />
</section>
  
    </>
  );
};

export default Home;
