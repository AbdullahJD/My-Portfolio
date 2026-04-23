import React from "react";
import "./Hero.css";
import heroImg from "../../assets/react.svg";
import heroimg1 from "../../assets/hero1.png";
import Html5 from "../../assets/html5.png";
import CSS3 from "../../assets/CSS3.png";
import javaScript from "../../assets/JavaScript.png";

const Hero = () => {
  return (
        <section className="hero-container">
            <div className="hero-content">
                <h2>Building Digital Experiences That Inspire</h2>
                <p>Passionate Frontend Developer | Transforming Ideas into Seamless and Visually Stunning Web Solutions</p>
            </div>

            <div className="hero-img">
                <div>
                    <div className="tech-icon">
                        <img src={heroImg} alt=""/>
                    </div>
                    <img src={heroimg1} alt="" className="profile-img"/>
                </div>

                <div>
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