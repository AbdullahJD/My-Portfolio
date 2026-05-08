import React from 'react'
import './ContactMe.css'
import ContactInfoCard from './ContactInfoCard/ContactInfoCard';
import emailIcon from "../../assets/email.png";
import githubIcon from "../../assets/github.gif";
import ContactForm from './ContactForm/ContactForm';

const ContactMe = () => {
  return (
    <section className='contact-container' id='contact'>
        <h5>Contact Me</h5>

        <div className='contact-content'>
            <div style={{flex: 1}}>
                <ContactInfoCard 
                    iconUrl={emailIcon}
                    text="Abdullah.o.aljuaidi@gmail.com"
                />

                <ContactInfoCard
                    iconUrl={githubIcon}
                    text="https://github.com/AbdullahJD"
                />    
            </div>
            <div style={{flex: 1}}>
                <ContactForm />
            </div>
        </div>

    </section>
  )
}

export default ContactMe
