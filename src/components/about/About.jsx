import React, { useState } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import image1 from '../../assets/images/about-image.png'
import { FaFacebook, FaLinkedinIn, FaPinterest, FaSkype, FaDove } from 'react-icons/fa'
import './about.css'
import Education from './Education'
import Skills from './Skills'
import Award from './Award'
import './education.css'
import './Skills'
import './Award'

const About = () => {
  const [aboutFilter, setAboutFilter] = useState('ABOUT')

  return (
    <section id="about">
      <Container>
        <Row>
          <Col lg={12} className="mb-5">
            <h2>About Me</h2>
          </Col>

          <Col lg={4} md={3} className="mb-3">
            <div className="about_btns d-flex flex-column align-items-center">
              <button
                className={`about_btn ${aboutFilter === 'ABOUT' ? 'about_btn-active' : ''}`}
                onClick={() => setAboutFilter('ABOUT')}
              >
                About Me
              </button>
              <button
                className={`about_btn ${aboutFilter === 'EDUCATION' ? 'about_btn-active' : ''}`}
                onClick={() => setAboutFilter('EDUCATION')}
              >
                Education
              </button>
              <button
                className={`about_btn ${aboutFilter === 'SKILLS' ? 'about_btn-active' : ''}`}
                onClick={() => setAboutFilter('SKILLS')}
              >
                Skills
              </button>
              <button
                className={`about_btn ${aboutFilter === 'AWARD' ? 'about_btn-active' : ''}`}
                onClick={() => setAboutFilter('AWARD')}
              >
                Award
              </button>
            </div>
          </Col>

          <Col lg={8} md={9}>
            {aboutFilter === 'ABOUT' && (
              <div className="about_content_wrapper d-flex gap-5">
                <div className="about_img w-25">
                  <img src={image1} alt="About Me" className="w-100" />
                </div>
                <div className="about_content w-75">
                  <h2>Md Golam Kibria</h2>
                  <p>
                    Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of
                    classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin
                    professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words,
                    consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical
                    literature, discovered the undoubtable source.
                  </p>
                  <div className="social_links">
                    <h6 className="mb-2">Connect with me:</h6>
                    <span>
                      <a href="#"><FaFacebook /></a>
                    </span>
                    <span>
                      <a href="#"><FaLinkedinIn /></a>
                    </span>
                    <span>
                      <a href="#"><FaPinterest /></a>
                    </span>
                    <span>
                      <a href="#"><FaSkype /></a>
                    </span>
                    <span>
                      <a href="#"><FaDove /></a>
                    </span>
                  </div>
                </div>
              </div>
            )}

            {aboutFilter === 'EDUCATION' && <Education />}
            {aboutFilter === 'SKILLS' && <Skills />}
            {aboutFilter === 'AWARD' && <Award />}
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default About
