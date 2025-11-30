import React from "react";
import "./Blogs.css";

// example images from your assets folder - replace with real blog images
import b1 from "../assets/about-img.jpg";
import b2 from "../assets/hero.jpg";
import b3 from "../assets/panel.jpg";
import b4 from "../assets/logo.png";

const Blogs = () => {
  const posts = [
    {
      id: 1,
      title: "DYC Global Private Limited Announces Exciting Changes",
      img: b1,
      link: "/blog/1",
    },
    {
      id: 2,
      title: "Building Trust Through Integrity: Cornerstone Values in Action",
      img: b2,
      link: "/blog/2",
    },
    {
      id: 3,
      title: "Navigating Industry Compliance: Importance of QHSE Standards",
      img: b3,
      link: "/blog/3",
    },
    {
      id: 4,
      title: "Prioritizing Safety in Every Sector: Commitment to Excellence",
      img: b4,
      link: "/blog/4",
    },
  ];

  return (
    <div className="blogs-page">
      {/* banner like About page */}
      <div className="blogs-banner">
        <h1>Blogs</h1>
      </div>

      <div className="blogs-body">
        <div className="blogs-grid">
          {posts.map((p) => (
            <article className="blog-card" key={p.id}>
              <div className="blog-image">
                <img src={p.img} alt={p.title} />
              </div>

              <div className="blog-content">
                <h3 className="blog-title">{p.title}</h3>
                <a className="read-more" href={p.link}>
                  Read more <span className="arrow">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
