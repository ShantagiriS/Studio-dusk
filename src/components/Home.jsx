import React from "react";
import Navbar from "./Navbar";
import "./Home.css";
import dusk from "../snaps/Dusk.mp4";

export default function Home() {
  return (
    <div className="home-page">
      <Navbar />

      <section className="hero">
        <div className="hero-left">
          <div className="top-line"></div>

          <p className="small-text">ORIGINAL AND CREATIVE IN THINKING</p>

          <h1>
            INGENIOUS DESIGN & <br />
            ARCHITECTURE
          </h1>

          <button>
            Read More <span>→</span>
          </button>
        </div>

        <div className="hero-right">
          <video autoPlay muted loop playsInline>
            <source src={dusk} type="video/mp4" />
          </video>
        </div>
      </section>

      <section className="services">
        <div className="service-card">
          <h3>ARCHITECTURE</h3>
          <p>We design buildings that enhance the human experience.</p>
        </div>

        <div className="service-card">
          <h3>INTERIOR DESIGN</h3>
          <p>We create interiors that reflect purpose and personality.</p>
        </div>

        <div className="service-card">
          <h3>SUSTAINABILITY</h3>
          <p>We create sustainable solutions for a better tomorrow.</p>
        </div>
      </section>
    </div>
  );
}
