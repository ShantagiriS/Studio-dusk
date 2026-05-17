import React from "react";
import Navbar from "./Navbar";
import "./Projects.css";

import naveen from "../snaps/naveen.jpg";
import pandav from "../snaps/pandav.jpg";
import lohit from "../snaps/lohit.jpg";
import bt from "../snaps/BT/snapsave-app_3764942419959868530.jpg";
import wood from "../snaps/wood.jpg";

export default function Projects() {
  const projects = [
    {
      title: "Sivakumar Interior",
      img: wood,
    },
    {
      title: "BRICK TALE Form",
      img: bt,
    },
    {
      title: "Padandavpura RESIDENCE",
      img: pandav,
    },
    {
      title: "Lohit RESIDENCE",
      img: lohit,
    },
    {
      title: "Naveen RESIDENCE",
      img: naveen,
    },
  ];

  return (
    <div className="projects-page">
      <Navbar />

      <section className="projects-section">
        <div className="top-line"></div>

        <p className="small-text">OUR WORK</p>

        <h2>PROJECTS</h2>

        <div className="project-grid">
          {projects.map((item, index) => (
            <div className="project-card" key={index}>
              <img src={item.img} alt="" />

              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
