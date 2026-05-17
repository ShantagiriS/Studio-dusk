import React from "react";
import Navbar from "./Navbar";
import "./Gallery.css";

import team from "../snaps/team.jpg";
import out from "../snaps/out2.jpeg";
import int from "../snaps/bed.jpg";
import con from "../snaps/conc.jpg";
import kit from "../snaps/kit.jpg";
import min from "../snaps/minm.jpg";
import wood from "../snaps/wood1.jpg";
import draw from "../snaps/Draw.jpg";
import bt from "../snaps/BT/snapsave-app_3764942419959868530.jpg";

export default function Gallery() {
  const galleryImages = [
    {
      id: 1,
      img: team,
      title: "Internal Dusk Team",
    },
    {
      id: 2,
      img: out,
      title: "External Dusk Team",
    },
    {
      id: 3,
      img: bt,
      title: "Modern Exterior",
    },
    {
      id: 4,
      img: int,
      title: "Luxury Interior",
    },
    {
      id: 5,
      img: con,
      title: "Concrete Design",
    },
    {
      id: 6,
      img: kit,
      title: "Kitchen Space",
    },
    {
      id: 7,
      img: min,
      title: "Minimal House",
    },
    {
      id: 8,
      img: wood,
      title: "Wooden Interior",
    },
    {
      id: 9,
      img: draw,
      title: "Planning",
    },
  ];

  return (
    <div className="gallery-page">
      <Navbar />

      <section className="gallery-section">
        <div className="gallery-header">
          <div className="top-line"></div>

          <p className="small-text">OUR GALLERY</p>

          <h1>GALLERY</h1>

          <div className="gallery-tabs">
            <span className="active">ALL</span>
            <span>ARCHITECTURE</span>
            <span>INTERIOR</span>
            <span>DETAILS</span>
          </div>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((item) => (
            <div className="gallery-card" key={item.id}>
              <img src={item.img} alt={item.title} />

              <div className="overlay">
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <button className="load-btn">
          Load More <span>→</span>
        </button>
      </section>
    </div>
  );
}
