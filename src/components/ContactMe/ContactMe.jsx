import React from 'react'
import {Container} from 'react-bootstrap'
import './ContactMe.css'
import ContactinfoCard from './ContactinfoCard'
import ContactForm from './ContactForm'
const ContactMe = () => {
  return (
    <section className='contact-container' id='contact'>
      <Container>
      <h5>Contact Me</h5>
        <div className='contact-content'>
            <div style={{flex: 1}}>
                <ContactinfoCard
                iconUrl="./assets/images/googleicon.png"
                text="admin@gmail.com" />
                <ContactinfoCard
                iconUrl="./assets/images/googleicon1.png"
                text="https://github.com" />
            </div>
            <div style={{flex: 1}}>
                <ContactForm />
            </div>
        </div>

      </Container>
    </section>
  )
}

export default ContactMe