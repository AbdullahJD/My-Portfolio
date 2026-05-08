import React from "react";
import "./Hero.css";
import heroImg from "../../assets/react.svg";
import heroimg1 from "../../assets/hero1.png";
import Html5 from "../../assets/html5.png";
import CSS3 from "../../assets/CSS3.png";
import javaScript from "../../assets/JavaScript.png";

const Hero = () => {
  return (
        <section className="hero-container" id="home">
            <div className="hero-content">
                <h2>I'm Abdullah Aljuaidi</h2>
                <p> Full-Stack Web Developer with +4 years of experience building scalable web applications using
                    Laravel, Node.js, and modern JavaScript frameworks. Experienced in RESTful APIs, secure
                    authentication, and database optimization. Passionate about clean architecture and production-ready
                    systems.
                </p>
            </div>

            <div className="hero-img">
                <div>
                    <img src={heroimg1} alt="" className="profile-img"/>
                </div>

                <div>
                    <div className="tech-icon">
                        <img src={heroImg} alt=""/>
                    </div>
                    <div className="tech-icon">
                        <img src={Html5} alt=""/> 
                    </div>
                    <div className="tech-icon">
                        <img src={CSS3} alt=""/> 
                    </div>
                    <div className="tech-icon">
                        <img src={javaScript} alt=""/> 
                    </div>
                </div> 
            </div>
        </section>
    )
}

export default Hero;