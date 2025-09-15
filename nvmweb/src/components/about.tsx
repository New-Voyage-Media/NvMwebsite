import React from "react";
import { motion } from "framer-motion";
import "./about.css";

const About: React.FC = () => {
  return (
    <section id="about" className="about-section">
      {/* Hero */}
      <motion.div
        className="about-hero"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>About Us</h1>
        <p>
          We fuse media creativity with cutting-edge tech to redefine
          storytelling.
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="about-timeline">
        <motion.div className="timeline-item" whileHover={{ scale: 1.05 }}>
          <h3>2022</h3>
          <p>Founded with a vision for media + tech synergy.</p>
        </motion.div>

        <motion.div className="timeline-item" whileHover={{ scale: 1.05 }}>
          <h3>2023</h3>
          <p>Expanded services into AI-driven video solutions.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
