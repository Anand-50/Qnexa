// import React, { useState } from 'react';
// import './Navbar.css';
// import { Link } from 'react-router-dom';
// import { FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';

// import logo from "./assets/logo.png";   // <-- Correct path

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);

//   const toggleMenu = () => {
//     setIsOpen(prev => !prev);
//   };

//   const handleDropdown = (dropdown) => {
//     setActiveDropdown(prev => (prev === dropdown ? null : dropdown));
//   };

//   const handleLinkClick = () => {
//     setIsOpen(false);
//     setActiveDropdown(null);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
        
//         <div className="nav-logo">
//           <img src={logo} alt="Logo" className="nav-logo-img" />
//         </div>

//         <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          
//           <div className="nav-item">
//             <Link to="/" className="nav-link" onClick={handleLinkClick}>Home</Link>
//           </div>

//           <div className="nav-item">
//             <Link to="/about" className="nav-link" onClick={handleLinkClick}>About</Link>
//           </div>

//           <div className="nav-item">
//             <Link to="/services" className="nav-link" onClick={handleLinkClick}>Services</Link>
//           </div>

//           <div className="nav-item">
//             <Link to="/blogs" className="nav-link" onClick={handleLinkClick}>Blogs</Link>
//           </div>

//           <div className={`nav-item dropdown ${activeDropdown === 'assist' ? 'open' : ''}`}>
//             <button
//               className="nav-link dropdown-btn"
//               onClick={() => handleDropdown('assist')}
//             >
//               Assit to enhance <FaChevronDown className="dropdown-icon" />
//             </button>

//             <div className={`dropdown-menu ${activeDropdown === 'assist' ? 'active' : ''}`}>
//               <div className="dropdown-section">
//                 <div className="dropdown-section-title">1</div>
//                 <Link to="/complaints" className="dropdown-link" onClick={handleLinkClick}>Complaints</Link>
//                 <Link to="/appeal" className="dropdown-link" onClick={handleLinkClick}>Appeal</Link>
//               </div>

//               <div className="dropdown-divider" />

//               <div className="dropdown-section">
//                 <div className="dropdown-section-title">2</div>
//                 <Link to="/testimonials" className="dropdown-link" onClick={handleLinkClick}>Testimonials</Link>
//               </div>
//             </div>
//           </div>

//           <div className="nav-item">
//             <Link to="/careers" className="nav-link" onClick={handleLinkClick}>Careers</Link>
//           </div>

//           <div className="nav-item">
//             <Link to="/contact" className="nav-link" onClick={handleLinkClick}>Contact Us</Link>
//           </div>

//         </div>

//         <div className="nav-toggle" onClick={toggleMenu}>
//           {isOpen ? <FaTimes /> : <FaBars />}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { Link, useLocation } from 'react-router-dom';
import { FaChevronDown, FaBars, FaTimes } from 'react-icons/fa';

import logo from "./assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [currentPage, setCurrentPage] = useState('');
  const location = useLocation();

  useEffect(() => {
    setCurrentPage(location.pathname);
  }, [location]);

  const toggleMenu = () => {
    setIsOpen(prev => !prev);
  };

  const handleDropdown = (dropdown) => {
    setActiveDropdown(prev => (prev === dropdown ? null : dropdown));
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const isCurrentPage = (path) => {
    return currentPage === path;
  };

  // Check if current page is part of complaints/appeals section
  const isComplaintsSection = currentPage.includes('/complaints');

  return (
    <nav className="navbar">
      <div className="nav-container">
        
        <div className="nav-logo">
          <img src={logo} alt="Logo" className="nav-logo-img" />
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          
          <div className="nav-item">
            <Link 
              to="/" 
              className={`nav-link ${isCurrentPage('/') ? 'current-page' : ''}`} 
              onClick={handleLinkClick}
            >
              Home
              {isCurrentPage('/') && <span className="page-indicator"></span>}
            </Link>
          </div>

          <div className="nav-item">
            <Link 
              to="/about" 
              className={`nav-link ${isCurrentPage('/about') ? 'current-page' : ''}`} 
              onClick={handleLinkClick}
            >
              About
              {isCurrentPage('/about') && <span className="page-indicator"></span>}
            </Link>
          </div>

          <div className="nav-item">
            <Link 
              to="/services" 
              className={`nav-link ${isCurrentPage('/services') ? 'current-page' : ''}`} 
              onClick={handleLinkClick}
            >
              Services
              {isCurrentPage('/services') && <span className="page-indicator"></span>}
            </Link>
          </div>

          <div className="nav-item">
            <Link 
              to="/blogs" 
              className={`nav-link ${isCurrentPage('/blogs') ? 'current-page' : ''}`} 
              onClick={handleLinkClick}
            >
              Blogs
              {isCurrentPage('/blogs') && <span className="page-indicator"></span>}
            </Link>
          </div>

          <div className={`nav-item dropdown ${activeDropdown === 'assist' ? 'open' : ''}`}>
            <button
              className={`nav-link dropdown-btn ${isComplaintsSection ? 'current-page' : ''}`}
              onClick={() => handleDropdown('assist')}
            >
              Assist to enhance <FaChevronDown className="dropdown-icon" />
              {isComplaintsSection && <span className="page-indicator"></span>}
            </button>

            <div className={`dropdown-menu ${activeDropdown === 'assist' ? 'active' : ''}`}>
              <div className="dropdown-section">
                <div className="dropdown-section-title">Document Services</div>
                <Link to="/complaints" className="dropdown-link" onClick={handleLinkClick}>
                  Complaints
                  {currentPage === '/complaints' && <span className="dropdown-indicator"></span>}
                </Link>
                
              </div>

              <div className="dropdown-divider" />

              <div className="dropdown-section">
                <div className="dropdown-section-title">Client Feedback</div>
                <Link to="/testimonials" className="dropdown-link" onClick={handleLinkClick}>
                  Testimonials
                  {isCurrentPage('/testimonials') && <span className="dropdown-indicator"></span>}
                </Link>
              </div>
            </div>
          </div>

          <div className="nav-item">
            <Link 
              to="/careers" 
              className={`nav-link ${isCurrentPage('/careers') ? 'current-page' : ''}`} 
              onClick={handleLinkClick}
            >
              Careers
              {isCurrentPage('/careers') && <span className="page-indicator"></span>}
            </Link>
          </div>

          <div className="nav-item">
            <Link 
              to="/contact" 
              className={`nav-link ${isCurrentPage('/contact') ? 'current-page' : ''}`} 
              onClick={handleLinkClick}
            >
              Contact Us
              {isCurrentPage('/contact') && <span className="page-indicator"></span>}
            </Link>
          </div>

        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;