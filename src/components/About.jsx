import React from "react";
import Navbar from "./Navbar";
import "./About.css";
import rakshi from "../snaps/r2.png";
import akka from "../snaps/akka.jpeg";

export default function About() {
  return (
    <div className="about-page">
      <Navbar />

      <section className="about-modern">
        {/* Left Content */}
        <div className="about-content">
          <div className="top-line"></div>

          <p className="small-text">WHO WE ARE</p>

          <h1>
            DESIGNING <br />
            SPACES THAT <br />
            INSPIRE
          </h1>

          <p className="description">
            StudioDusk Architects is a modern architecture studio focused on
            creating timeless and functional spaces. We blend creativity with
            simplicity to deliver elegant architectural experiences.
          </p>

          <button>
            Explore More <span>→</span>
          </button>
        </div>

        {/* Right Images */}
        <div className="team-layout">
          {/* Card 1 */}
          <div className="team-card first-card">
            <img src={rakshi} alt="" />

            <div className="card-content">
              <h3>Ar.Rakshit Nataraj</h3>
              <p>Principal Architect</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="team-card second-card">
            <img src={akka} alt="" />

            <div className="card-content">
              <h3>Ar.Darshana</h3>
              <p>Interior Designer</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
