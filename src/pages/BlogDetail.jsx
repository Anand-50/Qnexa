import React from "react";
import { useParams, Link } from "react-router-dom";
import "./BlogDetail.css";

// Import images
import b1 from "../assets/about-img.jpg";
import b2 from "../assets/hero.jpg";
import b3 from "../assets/panel.jpg";
import b4 from "../assets/logo.png";

const BlogDetail = () => {
  const { id } = useParams();

  // Blog data - in real app, this would come from API or context
  const blogPosts = {
    1: {
      id: 1,
      title: "DYC Global Private Limited Announces Exciting Changes",
      img: b1,
      excerpt: "We are thrilled to announce major transformations in our organizational structure and service offerings...",
      fullContent: `
        <p>We are thrilled to announce major transformations in our organizational structure and service offerings that will enhance our ability to serve our clients better. These changes reflect our commitment to innovation and growth in an ever-evolving market landscape.</p>
        
        <h2>Strategic Organizational Restructuring</h2>
        
        <p>Key changes include:</p>
        <ul>
          <li>Expansion of our service portfolio to include new industry verticals</li>
          <li>Implementation of advanced technology solutions for improved efficiency</li>
          <li>Restructuring of our leadership team to better align with strategic goals</li>
          <li>Enhanced customer support systems for 24/7 assistance</li>
        </ul>
        
        <img src="${b1}" alt="Organization Changes" class="blog-detail-image" />
        
        <h2>Enhanced Service Offerings</h2>
        
        <p>These strategic moves position DYC Global for sustained growth and continued excellence in delivering value to our stakeholders. Our team remains dedicated to maintaining the high standards that our clients have come to expect from us.</p>
        
        <p>We believe these changes will not only strengthen our market position but also create new opportunities for collaboration and innovation. Stay tuned for more updates as we embark on this exciting new chapter.</p>
        
        <blockquote>
          "This restructuring represents our commitment to staying ahead of industry trends and delivering exceptional value to our clients." - CEO, DYC Global
        </blockquote>
      `,
      date: "March 15, 2024",
      author: "Admin",
      category: "Company News",
      readTime: "4 min read"
    },
    2: {
      id: 2,
      title: "Building Trust Through Integrity: Cornerstone Values in Action",
      img: b2,
      excerpt: "Trust is the foundation of every successful business relationship. At DYC Global, integrity isn't just a word...",
      fullContent: `
        <p>Trust is the foundation of every successful business relationship. At DYC Global, integrity isn't just a word - it's the cornerstone of everything we do. Our commitment to ethical practices and transparent operations has been key to building lasting partnerships.</p>
        
        <h2>Our Core Values in Action</h2>
        
        <p>Our core values in action:</p>
        <ul>
          <li><strong>Transparency:</strong> Open communication with all stakeholders</li>
          <li><strong>Accountability:</strong> Taking responsibility for our actions and outcomes</li>
          <li><strong>Reliability:</strong> Consistently delivering on our promises</li>
          <li><strong>Ethical Practices:</strong> Adhering to the highest moral standards</li>
        </ul>
        
        <img src="${b2}" alt="Trust Building" class="blog-detail-image" />
        
        <h2>Sustainable Relationship Building</h2>
        
        <p>These principles guide our decision-making processes and ensure that we maintain the trust our clients have placed in us. By prioritizing integrity, we create sustainable relationships that withstand market challenges and time.</p>
        
        <p>Our team undergoes regular ethics training and we have implemented robust compliance frameworks to ensure that every team member understands and embodies these values in their daily work.</p>
      `,
      date: "March 10, 2024",
      author: "CEO Office",
      category: "Values",
      readTime: "5 min read"
    },
    3: {
      id: 3,
      title: "Navigating Industry Compliance: Importance of QHSE Standards",
      img: b3,
      excerpt: "In today's regulated business environment, maintaining Quality, Health, Safety, and Environment standards...",
      fullContent: `
        <p>In today's regulated business environment, maintaining Quality, Health, Safety, and Environment (QHSE) standards is not just a legal requirement but a strategic imperative. Proper compliance ensures operational excellence and protects both people and the planet.</p>
        
        <h2>Why QHSE Matters</h2>
        
        <ul>
          <li><strong>Risk Mitigation:</strong> Identifies and controls potential hazards</li>
          <li><strong>Legal Compliance:</strong> Meets regulatory requirements across jurisdictions</li>
          <li><strong>Reputation Management:</strong> Builds trust with clients and stakeholders</li>
          <li><strong>Operational Efficiency:</strong> Streamlines processes and reduces waste</li>
        </ul>
        
        <img src="${b3}" alt="QHSE Standards" class="blog-detail-image" />
        
        <h2>Our Comprehensive QHSE System</h2>
        
        <p>Our comprehensive QHSE management system includes regular audits, employee training programs, and continuous improvement initiatives. We've invested in state-of-the-art monitoring technology to ensure we not only meet but exceed industry standards.</p>
        
        <p>Recent achievements in our QHSE journey include achieving ISO 9001:2015 certification and reducing our environmental footprint by 25% over the past year through sustainable practices and energy-efficient operations.</p>
      `,
      date: "March 5, 2024",
      author: "QHSE Department",
      category: "Compliance",
      readTime: "6 min read"
    },
    4: {
      id: 4,
      title: "Prioritizing Safety in Every Sector: Commitment to Excellence",
      img: b4,
      excerpt: "Safety is not an option but a fundamental right of every employee and stakeholder. Our zero-incident philosophy...",
      fullContent: `
        <p>Safety is not an option but a fundamental right of every employee and stakeholder. Our zero-incident philosophy drives us to implement the highest safety standards across all operations, ensuring a secure working environment for everyone.</p>
        
        <h2>Our Safety Framework</h2>
        
        <ul>
          <li><strong>Proactive Risk Assessment:</strong> Identifying potential hazards before they become incidents</li>
          <li><strong>Comprehensive Training:</strong> Regular safety drills and certification programs</li>
          <li><strong>Emergency Preparedness:</strong> Robust response plans for various scenarios</li>
          <li><strong>Continuous Monitoring:</strong> Real-time safety performance tracking</li>
        </ul>
        
        <img src="${b4}" alt="Safety Excellence" class="blog-detail-image" />
        
        <h2>Advanced Safety Technologies</h2>
        
        <p>We've implemented advanced safety technologies including IoT sensors for real-time monitoring, AI-powered risk prediction systems, and mobile safety applications that empower every employee to report concerns instantly.</p>
        
        <p>Our safety record speaks for itself - with a 40% reduction in workplace incidents over the past two years and recognition from industry bodies for our innovative safety initiatives. We believe that investing in safety is investing in our most valuable asset: our people.</p>
        
        <p>Looking ahead, we're developing next-generation safety protocols that incorporate virtual reality training and predictive analytics to further enhance our safety performance.</p>
      `,
      date: "February 28, 2024",
      author: "Safety Committee",
      category: "Safety",
      readTime: "7 min read"
    }
  };

  const post = blogPosts[id];

  if (!post) {
    return (
      <div className="blog-detail-page">
        <div className="blog-not-found">
          <h1>Blog Post Not Found</h1>
          <p>The blog post you're looking for doesn't exist.</p>
          <Link to="/blogs" className="back-to-blogs">Back to Blogs</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-detail-page">
      {/* Blog Header */}
      <div className="blog-detail-header">
        <div className="container">
          <Link to="/blogs" className="back-to-blogs">
            ← Back to Blogs
          </Link>
          <div className="blog-detail-meta">
            <span className="blog-category">{post.category}</span>
            <span className="blog-read-time">{post.readTime}</span>
          </div>
          <h1 className="blog-detail-title">{post.title}</h1>
          <div className="blog-detail-info">
            <span className="blog-author">By {post.author}</span>
            <span className="blog-date">{post.date}</span>
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <div className="blog-detail-content">
        <div className="container">
          <div className="blog-featured-image">
            <img src={post.img} alt={post.title} />
          </div>
          
          <div 
            className="blog-full-content"
            dangerouslySetInnerHTML={{ __html: post.fullContent }}
          />
          
          <div className="blog-detail-actions">
            <Link to="/blogs" className="back-to-blogs-btn">
              ← Back to All Blogs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;