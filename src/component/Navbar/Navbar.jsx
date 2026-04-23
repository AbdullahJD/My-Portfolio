import React, { useState } from "react";
import "./Navbar.css";
import MobileNav from "./MobileNav/MobileNav";
import { BadgeCheck } from "lucide-react";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const toggleMenu = () => {
    setOpenMenu(!openMenu);
  };

  return (
    <>
      <MobileNav isOpen={openMenu} toggleMenu={toggleMenu} />

      <nav className="nav-wrapper">
        <div className="nav-content">
          
          {/* Logo / Icon */}
          <div className="logo" onClick={() => window.location.reload()}>
                <BadgeCheck size={30} className="boldest-icon" />
                <span>Boldest</span>
            </div>

          {/* Menu */}
          <ul>
            <li>
              <a href="#home" className="menu-item">Home</a>
            </li>
            <li>
              <a href="#skills" className="menu-item">Skills</a>
            </li>
            <li>
              <a href="#work" className="menu-item">Work Experience</a>
            </li>
            <li>
              <a href="#contact" className="menu-item">Contact Me</a>
            </li>

            <button className="contact-btn" onClick={() => {}}>
              Hire Me
            </button>
          </ul>

          {/* Mobile Button */}
          <button className="menu-btn" onClick={toggleMenu}>
            <span
              className="material-symbols-outlined"
              style={{ fontSize: "1.8rem" }}
            >
              {openMenu ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;