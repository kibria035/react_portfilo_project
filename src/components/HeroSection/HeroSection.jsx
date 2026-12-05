import React, { useRef, useEffect } from 'react';
import './HeroSection.css';
import { Container, Row, Col } from 'react-bootstrap';
import heroimg from '../../assets/images/about-image.png';
import { init } from 'ityped';

const HeroSection = () => {
  const textRef = useRef(null);
  const typedInitialized = useRef(false); // Prevent double init

  useEffect(() => {
    if (textRef.current && !typedInitialized.current) {
      init(textRef.current, {
        showCursor: true,
        backDelay: 1500,
        backSpeed: 60,
        strings: [
          'Md Golam Kibria',
          'a Web Developer',
          'Content Creator',
          'Youtuber',
        ],
      });
      typedInitialized.current = true;
    }
  }, []);

  return (
    <section className="hero_section" id="home">
      <Container>
        <Row>
          <Col lg={6} md={6} sm={12}>
            <div className="hero_content">
              <p className="mb-3">Welcome to my world</p>
              <h2 className="hero_title mb-4">
                I'm <span ref={textRef} className="typed-span"></span>
              </h2>
              <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry Lorem ipsum, dolor sit amet consectetur adipisicing elit. Neque rerum ipsum eveniet id quos quidem consequatur laboriosam. Natus, facilis obcaecati!
              </p>
              <div className="mb-4 hero_btns d-flex align-items-center gap-4">
                <button className="btn hire_btn">
                  <a href="#">Hire Me</a>
                </button>
                <button className="btn">Contact</button>
              </div>
            </div>
          </Col>
          <Col lg={6} md={6} sm={12}>
            <div className="hero_img">
              <img src={heroimg} alt="Hero" className="w-100" />
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;
